import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, from, firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

interface PublicKeyResponse {
  publicKey: string;
  algorithm: string;
  serverTime: number;
}

interface CachedKeyEntry {
  cryptoKey: CryptoKey;
  serverOffsetMs: number;
  fetchedAt: number;
}

@Injectable({
  providedIn: 'root'
})
export class CryptoService {
  private static readonly KEY_REFRESH_INTERVAL_MS = 5 * 60 * 1000;
  private static readonly MAX_RSA_OAEP_BYTES = 190;

  private readonly publicKeyUrl = `${environment.apiUrl}/auth/public-key`;
  private cachedKeyPromise: Promise<CachedKeyEntry> | null = null;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Cifra una contraseña con RSA-OAEP (SHA-256) añadiendo timestamp sincronizado
   * con el servidor y nonce aleatorio para mitigación anti-replay.
   */
  encryptPassword(plainPassword: string): Observable<string> {
    return from(this.encryptPasswordAsync(plainPassword));
  }

  clearCache(): void {
    this.cachedKeyPromise = null;
  }

  private async encryptPasswordAsync(plainPassword: string): Promise<string> {
    if (!isPlatformBrowser(this.platformId) || typeof window === 'undefined' || !window.crypto?.subtle) {
      throw new Error('El cifrado seguro requiere un navegador en contexto seguro (HTTPS o localhost).');
    }

    const { cryptoKey, serverOffsetMs } = await this.getPublicKeyEntry();
    const payload = JSON.stringify({
      p: plainPassword,
      t: Math.round(Date.now() + serverOffsetMs),
      n: this.generateNonce()
    });

    const encoded = new TextEncoder().encode(payload);
    if (encoded.byteLength > CryptoService.MAX_RSA_OAEP_BYTES) {
      throw new Error('La contraseña excede la longitud máxima permitida para cifrado seguro.');
    }

    const encrypted = await window.crypto.subtle.encrypt(
      { name: 'RSA-OAEP' },
      cryptoKey,
      encoded
    );

    return this.arrayBufferToBase64(encrypted);
  }

  private async getPublicKeyEntry(): Promise<CachedKeyEntry> {
    if (this.cachedKeyPromise) {
      try {
        const entry = await this.cachedKeyPromise;
        if (Date.now() - entry.fetchedAt < CryptoService.KEY_REFRESH_INTERVAL_MS) {
          return entry;
        }
      } catch {
        this.cachedKeyPromise = null;
      }
    }

    this.cachedKeyPromise = this.fetchAndImportPublicKey();
    try {
      return await this.cachedKeyPromise;
    } catch (err) {
      this.cachedKeyPromise = null;
      throw err;
    }
  }

  private async fetchAndImportPublicKey(): Promise<CachedKeyEntry> {
    const resp = await firstValueFrom(this.http.get<PublicKeyResponse>(this.publicKeyUrl));
    const derBuffer = this.base64ToArrayBuffer(resp.publicKey);

    const cryptoKey = await window.crypto.subtle.importKey(
      'spki',
      derBuffer,
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['encrypt']
    );

    const serverOffsetMs = typeof resp.serverTime === 'number' ? resp.serverTime - Date.now() : 0;
    return {
      cryptoKey,
      serverOffsetMs,
      fetchedAt: Date.now()
    };
  }

  private generateNonce(): string {
    const bytes = new Uint8Array(4);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  private base64ToArrayBuffer(base64: string): ArrayBuffer {
    const binary = atob(base64.trim());
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  }

  private arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
}
