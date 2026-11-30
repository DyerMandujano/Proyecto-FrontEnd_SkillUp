import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SolicitudPagoResponse } from '../models/admin.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SolicitudPagoService {

  private apiUrl = `${environment.apiUrl}/solicitudes-pago`;

  constructor(private http: HttpClient) { }

  enviarSolicitud(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/subir`, formData);
  }

  listarPorEstudiante(idEstudiante: number): Observable<SolicitudPagoResponse[]> {
    return this.http.get<SolicitudPagoResponse[]>(`${this.apiUrl}/estudiante/${idEstudiante}`);
  }

  obtenerComprobanteBlob(ruta: string): Observable<Blob> {
    const url = obtenerUrlComprobante(ruta);
    return this.http.get(url, { responseType: 'blob' });
  }
}

/**
 * Resuelve la URL absoluta del comprobante en el backend cuando el servidor devuelve una ruta relativa.
 */
export function obtenerUrlComprobante(ruta: string | undefined): string {
  if (!ruta) return '';
  const rutaNormalizada = ruta.trim().replace(/\\/g, '/');
  if (rutaNormalizada.startsWith('http://') || rutaNormalizada.startsWith('https://')) {
    return rutaNormalizada;
  }
  const backendBaseUrl = environment.apiUrl.replace(/\/api\/?$/, '');
  const rutaConSlash = rutaNormalizada.startsWith('/') ? rutaNormalizada : `/${rutaNormalizada}`;
  return `${backendBaseUrl}${rutaConSlash}`;
}
