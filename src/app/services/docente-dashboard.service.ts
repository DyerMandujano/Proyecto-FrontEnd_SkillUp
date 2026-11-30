/**
 * Archivo fuente TypeScript: app/services/docente-dashboard.service.ts
 * Implementa la lógica y tipado del módulo docente dashboard service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Certificado Por Curso.
 * @module SkillUpFrontend
 */
export interface CertificadoPorCurso {
  /** Estado interno o propiedad para nombre curso. */
  nombreCurso: string;
  /** Estado interno o propiedad para cantidad. */
  cantidad: number;
}

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Ranking Curso.
 * @module SkillUpFrontend
 */
export interface RankingCurso {
  /** Estado interno o propiedad para nombre curso. */
  nombreCurso: string;
  /** Estado interno o propiedad para total estudiantes. */
  totalEstudiantes: number;
}

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Tendencia.
 * @module SkillUpFrontend
 */
export interface Tendencia {
  /** Estado interno o propiedad para anio. */
  anio: number;
  /** Estado interno o propiedad para cantidad. */
  cantidad: number;
}

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Estudiante Por Curso.
 * @module SkillUpFrontend
 */
export interface EstudiantePorCurso {
  /** Estado interno o propiedad para nombre curso. */
  nombreCurso: string;
  /** Estado interno o propiedad para total estudiantes. */
  totalEstudiantes: number;
  /** Estado interno o propiedad para anio. */
  anio: number;
}

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Docente Dashboard Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class DocenteDashboardService {
  private apiUrl = `${environment.apiUrl}/docente-dashboard`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) {
  }

  /**
   * Obtiene certificados por curso.
   * @param idDocente parámetro de entrada (id docente).
   * @returns resultado de tipo {@code Observable<any[]>}.
   */
  getCertificadosPorCurso(idDocente: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/certificados-por-curso/${idDocente}`);
  }

  /**
   * Obtiene ranking cursos.
   * @param idDocente parámetro de entrada (id docente).
   * @returns resultado de tipo {@code Observable<any[]>}.
   */
  getRankingCursos(idDocente: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/ranking-cursos/${idDocente}`);
  }

  /**
   * Obtiene tendencia certificados.
   * @param idDocente parámetro de entrada (id docente).
   * @returns resultado de tipo {@code Observable<any[]>}.
   */
  getTendenciaCertificados(idDocente: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tendencia-certificados/${idDocente}`);
  }

  /**
   * Obtiene tendencia matriculas.
   * @param idDocente parámetro de entrada (id docente).
   * @returns resultado de tipo {@code Observable<any[]>}.
   */
  getTendenciaMatriculas(idDocente: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tendencia-matriculas/${idDocente}`);
  }

  /**
   * Obtiene estudiantes por curso.
   * @param idDocente parámetro de entrada (id docente).
   * @returns resultado de tipo {@code Observable<any[]>}.
   */
  getEstudiantesPorCurso(idDocente: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/estudiantes-por-curso/${idDocente}`);
  }
}
