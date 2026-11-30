/**
 * Archivo fuente TypeScript: app/services/solicitud-pago.service.ts
 * Implementa la lógica y tipado del módulo solicitud pago service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SolicitudPagoResponse } from '../models/admin.models';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Solicitud Pago Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class SolicitudPagoService {

  private apiUrl = `${environment.apiUrl}/solicitudes-pago`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

  /**
   * Envía solicitud.
   * @param formData parámetro de entrada (form data).
   * @returns resultado de tipo {@code Observable<any>}.
   */
  enviarSolicitud(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/subir`, formData);
  }

  /**
   * Lista por estudiante.
   * @param idEstudiante parámetro de entrada (id estudiante).
   * @returns resultado de tipo {@code Observable<SolicitudPagoResponse[]>}.
   */
  listarPorEstudiante(idEstudiante: number): Observable<SolicitudPagoResponse[]> {
    return this.http.get<SolicitudPagoResponse[]>(`${this.apiUrl}/estudiante/${idEstudiante}`);
  }

  /**
   * Obtiene comprobante blob.
   * @param ruta parámetro de entrada (ruta).
   * @returns resultado de tipo {@code Observable<Blob>}.
   */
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
