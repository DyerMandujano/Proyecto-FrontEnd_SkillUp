/**
 * Archivo fuente TypeScript: app/services/certificado.service.ts
 * Implementa la lógica y tipado del módulo certificado service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Certificado } from '../models/certificado.model';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Certificado Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class CertificadoService {
  private apiUrl = `${environment.apiUrl}/certificados`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

  /**
   * Genera certificado.
   * @param idEstudiante parámetro de entrada (id estudiante).
   * @param idCurso parámetro de entrada (id curso).
   * @returns resultado de tipo {@code Observable<Certificado>}.
   */
  generarCertificado(idEstudiante: number, idCurso: number): Observable<Certificado> {
    const params = new HttpParams()
      .set('idEstudiante', idEstudiante)
      .set('idCurso', idCurso);

    return this.http.post<Certificado>(`${this.apiUrl}/generar`, null, { params });
  }

  /**
   * Lista certificados por estudiante.
   * @param idEstudiante parámetro de entrada (id estudiante).
   * @returns resultado de tipo {@code Observable<any[]>}.
   */
  listarCertificadosPorEstudiante(idEstudiante: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/estudiante/${idEstudiante}`);
  }
}