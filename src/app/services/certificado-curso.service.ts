/**
 * Archivo fuente TypeScript: app/services/certificado-curso.service.ts
 * Implementa la lógica y tipado del módulo certificado curso service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CertificadoCurso } from '../models/certificadoEstudiante';
import { CertificadoDocente } from '../models/certificadoDocente';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Certificado Curso Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class CertificadoCursoService {

   private baseUrl = `${environment.apiUrl}/certificados`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

    listarCertificadosPorEstudiante(idEstudiante: number): Observable<CertificadoCurso[]> {
    return this.http.get<CertificadoCurso[]>(`${this.baseUrl}/estudiante/${idEstudiante}`);
  }

  /**
   * Lista certificados por docente.
   * @param idDocente parámetro de entrada (id docente).
   * @returns resultado de tipo {@code Observable<CertificadoDocente[]>}.
   */
  listarCertificadosPorDocente(idDocente: number): Observable<CertificadoDocente[]> {
    return this.http.get<CertificadoDocente[]>(`${this.baseUrl}/docente/${idDocente}`);
  }

}
