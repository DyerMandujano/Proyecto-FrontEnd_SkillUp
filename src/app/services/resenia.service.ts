/**
 * Archivo fuente TypeScript: app/services/resenia.service.ts
 * Implementa la lógica y tipado del módulo resenia service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Resenia Curso.
 * @module SkillUpFrontend
 */
export interface ReseniaCurso {
  /** Estado interno o propiedad para id resenia curso. */
  idReseniaCurso?: number;
  /** Estado interno o propiedad para id curso. */
  idCurso: number;
  /** Estado interno o propiedad para id estudiante. */
  idEstudiante: number;
  /** Estado interno o propiedad para nombre estudiante. */
  nombreEstudiante?: string;
  /** Estado interno o propiedad para calificacion. */
  calificacion: number;
  /** Estado interno o propiedad para comentario. */
  comentario: string;
  /** Estado interno o propiedad para fecha resenia. */
  fechaResenia?: string;
  /** Estado interno o propiedad para estado. */
  estado?: number;
}

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Registrar Resenia Request.
 * @module SkillUpFrontend
 */
export interface RegistrarReseniaRequest {
  /** Estado interno o propiedad para id estudiante. */
  idEstudiante: number;
  /** Estado interno o propiedad para calificacion. */
  calificacion: number;
  /** Estado interno o propiedad para comentario. */
  comentario: string;
}

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Resenia Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class ReseniaService {

  private apiUrl = `${environment.apiUrl}/cursos`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) {}

  /**
   * Lista resenias.
   * @param idCurso parámetro de entrada (id curso).
   * @returns resultado de tipo {@code Observable<ReseniaCurso[]>}.
   */
  listarResenias(idCurso: number): Observable<ReseniaCurso[]> {
    return this.http.get<ReseniaCurso[]>(`${this.apiUrl}/${idCurso}/resenias`);
  }

  /**
   * Registra resenia.
   * @param idCurso parámetro de entrada (id curso).
   * @param payload parámetro de entrada (payload).
   * @returns resultado de tipo {@code Observable<ReseniaCurso>}.
   */
  registrarResenia(idCurso: number, payload: RegistrarReseniaRequest): Observable<ReseniaCurso> {
    return this.http.post<ReseniaCurso>(`${this.apiUrl}/${idCurso}/resenias`, payload);
  }
}
