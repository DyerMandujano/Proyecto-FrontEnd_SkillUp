/**
 * Archivo fuente TypeScript: app/services/leccion.service.ts
 * Implementa la lógica y tipado del módulo leccion service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Leccion } from '../models/leccion.model';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Leccion Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class LeccionService {

  private apiUrl = `${environment.apiUrl}/lecciones`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) {}

  /**
   * Lista lecciones por seccion.
   * @param idSeccion parámetro de entrada (id seccion).
   * @returns resultado de tipo {@code Observable<Leccion[]>}.
   */
  listarLeccionesPorSeccion(idSeccion: number): Observable<Leccion[]> {
    return this.http.get<Leccion[]>(`${this.apiUrl}/seccion/${idSeccion}`);
  }

  /**
   * Obtiene leccion por id.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<Leccion>}.
   */
  obtenerLeccionPorId(id: number): Observable<Leccion> {
    return this.http.get<Leccion>(`${this.apiUrl}/${id}`);
  }

insertarLeccion(leccion: Leccion, archivoSubtitulos?: File): Observable<string> {
    const formData = new FormData();
    formData.append('leccion', new Blob([JSON.stringify(leccion)], { type: 'application/json' }));

    if (leccion.materiales) {
      leccion.materiales.forEach((material) => {
        if (material.archivoFisico) {
          formData.append('archivos', material.archivoFisico, material.archivoFisico.name);
        }
      });
    }
        if (archivoSubtitulos) {
      formData.append('subtitulos', archivoSubtitulos, archivoSubtitulos.name);
    }
    return this.http.post(`${this.apiUrl}`, formData, { responseType: 'text' });
  }

  /**
   * Actualiza leccion.
   * @param id parámetro de entrada (id).
   * @param leccion parámetro de entrada (leccion).
   * @param archivoSubtitulos parámetro de entrada (archivo subtitulos).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  actualizarLeccion(id: number, leccion: Leccion, archivoSubtitulos?: File): Observable<string> {
    const formData = new FormData();
    
    formData.append('leccion', new Blob([JSON.stringify(leccion)], { type: 'application/json' }));

    if (leccion.materiales) {
      leccion.materiales.forEach((material) => {
        if (material.archivoFisico) {
          formData.append('archivos', material.archivoFisico, material.archivoFisico.name);
        }
      });
    }

        if (archivoSubtitulos) {
      formData.append('subtitulos', archivoSubtitulos, archivoSubtitulos.name);
    }
    return this.http.put(`${this.apiUrl}/${id}`, formData, { responseType: 'text' });
  }

  /**
   * Elimina leccion.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  eliminarLeccion(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}