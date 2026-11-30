/**
 * Archivo fuente TypeScript: app/services/evaluacion-curso.service.ts
 * Implementa la lógica y tipado del módulo evaluacion curso service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EvaluacionCurso, EvaluacionEstado, EvaluacionResultado } from '../models/evaluacionCurso';
import { Evaluacion } from '../models/evaluacion';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Evaluacion Curso Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class EvaluacionCursoService {

  private apiUrl = `${environment.apiUrl}/evaluacion`;
  private apiUrl2 = `${environment.apiUrl}/evaluaciones`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

  /**
   * Lista evaluacion.
   * @param idSeccion parámetro de entrada (id seccion).
   * @returns resultado de tipo {@code Observable<EvaluacionCurso[]>}.
   */
  listarEvaluacion(idSeccion: number): Observable<EvaluacionCurso[]> {
    return this.http.get<EvaluacionCurso[]>(`${this.apiUrl}/seccion/${idSeccion}`);
  }

  /**
   * Lista titulo evaluacion.
   * @param idSeccion parámetro de entrada (id seccion).
   * @returns resultado de tipo {@code Observable<Evaluacion[]>}.
   */
  listarTituloEvaluacion(idSeccion: number): Observable<Evaluacion[]> {
    return this.http.get<Evaluacion[]>(`${this.apiUrl2}/seccion/${idSeccion}`);
  }

  /**
   * Obtiene estado evaluacion.
   * @param idSeccion parámetro de entrada (id seccion).
   * @param idEstudiante parámetro de entrada (id estudiante).
   * @returns resultado de tipo {@code Observable<EvaluacionEstado>}.
   */
  obtenerEstadoEvaluacion(idSeccion: number, idEstudiante: number): Observable<EvaluacionEstado> {
    return this.http.get<EvaluacionEstado>(`${this.apiUrl}/seccion/${idSeccion}/estado?idEstudiante=${idEstudiante}`);
  }

  /**
   * Envía evaluacion.
   * @param idSeccion parámetro de entrada (id seccion).
   * @param data parámetro de entrada (data).
   * @returns resultado de tipo {@code Observable<EvaluacionResultado>}.
   */
  enviarEvaluacion(idSeccion: number, data: { idEstudiante: number; idCurso?: number; respuestas: { idPregunta: number; idOpPregunta: number }[] }): Observable<EvaluacionResultado> {
    return this.http.post<EvaluacionResultado>(`${this.apiUrl}/seccion/${idSeccion}/enviar`, data);
  }

}
