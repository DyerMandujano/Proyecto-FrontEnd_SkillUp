/**
 * Archivo fuente TypeScript: app/services/auth.service.ts
 * Implementa la lógica y tipado del módulo auth service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, forkJoin, switchMap } from 'rxjs';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';
import { RegistroRequest } from '../models/registro-request.model';
import { CryptoService } from './crypto.service';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Auth Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private BASE_URL = `${environment.apiUrl}/auth`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private http: HttpClient,
    private cryptoService: CryptoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  /**
   * Inicia sesión.
   * @param credentials parámetro de entrada (credentials).
   * @returns resultado de tipo {@code Observable<LoginResponse>}.
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.cryptoService.encryptPassword(credentials.contrasenia).pipe(
      switchMap((encryptedPassword) =>
        this.http.post<LoginResponse>(`${this.BASE_URL}/login`, {
          username: credentials.username,
          contrasenia: encryptedPassword
        })
      )
    );
  }

  /**
   * Register.
   * @param userData parámetro de entrada (user data).
   * @returns resultado de tipo {@code Observable<any>}.
   */
  register(userData: RegistroRequest): Observable<any> {
    return this.cryptoService.encryptPassword(userData.usuario.contrasenia).pipe(
      switchMap((encryptedPassword) => {
        const encryptedPayload: RegistroRequest = {
          ...userData,
          usuario: {
            ...userData.usuario,
            contrasenia: encryptedPassword
          }
        };
        return this.http.post(`${this.BASE_URL}/registrar`, encryptedPayload, { responseType: 'text' });
      })
    );
  }

  /**
   * Save session.
   * @param response parámetro de entrada (response).
   */
  saveSession(response: LoginResponse): void {
    if (!isPlatformBrowser(this.platformId)) return;

    localStorage.setItem('token', response.token);

    const userData = {
      idUsuario: response.idUsuario,
      username: response.username,
      nombreCompleto: response.nombreCompleto,
      rol: response.rol,
      idRolEspecifico: response.idRolEspecifico,
      idPersona: response.idPersona
    };

    localStorage.setItem('currentUser', JSON.stringify(userData));
  }

  /**
   * Obtiene current user.
   * @returns resultado de tipo {@code LoginResponse | null}.
   */
  getCurrentUser(): LoginResponse | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  /**
   * Cierra sesión.
   */
  logout(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('idEstudiante');
    localStorage.removeItem('idDocente');
    localStorage.removeItem('idRolEspecifico');
    localStorage.removeItem('redirectAfterLogin');
  }

  /**
   * Obtiene token.
   * @returns resultado de tipo {@code string | null}.
   */
  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    return localStorage.getItem('token');
  }

  /**
   * Verifica si logged in.
   * @returns resultado de tipo {@code boolean}.
   */
  isLoggedIn(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;

    return !!localStorage.getItem('token') &&
           !!localStorage.getItem('currentUser');
  }

  // HU-22: Recuperación de contraseña con OTP real por correo electrónico
  solicitarCodigoRecuperacion(identificador: string): Observable<{ mensaje: string }> {
    return this.http.post<{ mensaje: string }>(
      `${this.BASE_URL}/recuperar-password/solicitar`,
      { identificador }
    );
  }

  validarCodigoRecuperacion(identificador: string, codigoOtp: string): Observable<{ mensaje: string }> {
    return this.http.post<{ mensaje: string }>(
      `${this.BASE_URL}/recuperar-password/validar-codigo`,
      { identificador, codigoOtp }
    );
  }

  verificarIdentificador(identificador: string): Observable<{ mensaje: string; username?: string }> {
    return this.http.post<{ mensaje: string; username?: string }>(
      `${this.BASE_URL}/recuperar-password/verificar`,
      { identificador }
    );
  }

  restablecerPassword(datos: {
    identificador: string;
    codigoOtp: string;
    nuevaContrasenia: string;
    confirmarContrasenia: string;
  }): Observable<{ mensaje: string }> {
    return forkJoin([
      this.cryptoService.encryptPassword(datos.nuevaContrasenia),
      this.cryptoService.encryptPassword(datos.confirmarContrasenia)
    ]).pipe(
      switchMap(([encryptedNueva, encryptedConfirmar]) =>
        this.http.post<{ mensaje: string }>(
          `${this.BASE_URL}/recuperar-password/cambiar`,
          {
            identificador: datos.identificador,
            codigoOtp: datos.codigoOtp,
            nuevaContrasenia: encryptedNueva,
            confirmarContrasenia: encryptedConfirmar
          }
        )
      )
    );
  }

  cambiarPasswordAutenticado(datos: {
    nuevaContrasenia: string;
    confirmarContrasenia: string;
  }): Observable<{ mensaje: string }> {
    return forkJoin([
      this.cryptoService.encryptPassword(datos.nuevaContrasenia),
      this.cryptoService.encryptPassword(datos.confirmarContrasenia)
    ]).pipe(
      switchMap(([encryptedNueva, encryptedConfirmar]) =>
        this.http.post<{ mensaje: string }>(
          `${this.BASE_URL}/cambiar-password`,
          {
            nuevaContrasenia: encryptedNueva,
            confirmarContrasenia: encryptedConfirmar
          }
        )
      )
    );
  }
}
