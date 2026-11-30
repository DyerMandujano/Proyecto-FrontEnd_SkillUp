/**
 * Archivo fuente TypeScript: app/services/estudiante.service.ts
 * Implementa la lógica y tipado del módulo estudiante service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model'; 
import { CursoMatricula } from '../models/CursoMatricula';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Estudiante Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class EstudianteService {

  private apiUrl = `${environment.apiUrl}/estudiantes`;
  private apiUrl2 = `${environment.apiUrl}/cursos/matricula/estudiante`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

  /**
   * Lista estudiantes.
   * @returns resultado de tipo {@code Observable<Estudiante[]>}.
   */
  listarEstudiantes(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.apiUrl);
  }

  /**
   * Obtiene estudiante.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<Estudiante>}.
   */
  obtenerEstudiante(id: number): Observable<Estudiante> {
    const url = `${this.apiUrl}/${id}`; 
    return this.http.get<Estudiante>(url);
  }

  obtenerCursosMatricula(id:number):Observable<CursoMatricula[]>
  {
    return this.http.get<CursoMatricula[]>(`${this.apiUrl2}/${id}`);
  }
}