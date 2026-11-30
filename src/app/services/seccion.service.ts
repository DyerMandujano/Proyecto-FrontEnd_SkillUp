/**
 * Archivo fuente TypeScript: app/services/seccion.service.ts
 * Implementa la lógica y tipado del módulo seccion service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Seccion } from '../models/seccion.model';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Seccion Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class SeccionService {

   private apiUrl = `${environment.apiUrl}/secciones`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

  /**
   * Lista secciones por curso.
   * @param idCurso parámetro de entrada (id curso).
   * @returns resultado de tipo {@code Observable<Seccion[]>}.
   */
  listarSeccionesPorCurso(idCurso: number): Observable<Seccion[]> {
    return this.http.get<Seccion[]>(`${this.apiUrl}/curso/${idCurso}`);
  }

  /**
   * Lista secciones activas por curso.
   * @param idCurso parámetro de entrada (id curso).
   * @returns resultado de tipo {@code Observable<Seccion[]>}.
   */
  listarSeccionesActivasPorCurso(idCurso: number): Observable<Seccion[]> {
    return this.http.get<Seccion[]>(`${this.apiUrl}/cursoAC/${idCurso}`);
  }

  /**
   * Obtiene seccion por id.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<Seccion>}.
   */
  obtenerSeccionPorId(id: number): Observable<Seccion> {
    return this.http.get<Seccion>(`${this.apiUrl}/seccion/${id}`);
  }

  /**
   * Insertar seccion.
   * @param seccion parámetro de entrada (seccion).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  insertarSeccion(seccion: Seccion): Observable<string> {
    return this.http.post(`${this.apiUrl}`, seccion, { responseType: 'text' });
  }

  /**
   * Actualiza seccion.
   * @param id parámetro de entrada (id).
   * @param seccion parámetro de entrada (seccion).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  actualizarSeccion(id: number, seccion: Seccion): Observable<string> {
    return this.http.put(`${this.apiUrl}/seccion/${id}`, seccion, { responseType: 'text' });
  }

  /**
   * Elimina seccion.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  eliminarSeccion(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/seccion/${id}`, { responseType: 'text' });
  }
}
