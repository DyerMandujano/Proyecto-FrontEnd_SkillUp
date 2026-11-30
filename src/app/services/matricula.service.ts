/**
 * Archivo fuente TypeScript: app/services/matricula.service.ts
 * Implementa la lógica y tipado del módulo matricula service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Matricula } from '../models/matricula';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Matricula Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class MatriculaService {

  private apiUrl = `${environment.apiUrl}/matriculas`;
  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

  /**
   * Insertar matricula.
   * @param idEstudiante parámetro de entrada (id estudiante).
   * @param idCurso parámetro de entrada (id curso).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  insertarMatricula(idEstudiante: number, idCurso: number): Observable<string> {
    const params = new HttpParams()
      .set('idEstudiante', idEstudiante)
      .set('idCurso', idCurso);

    return this.http.post(`${this.apiUrl}/insertar`, null, {
      params,
      responseType: 'text'
    });
  }

  /**
   * Verifica matricula.
   * @param idEstudiante parámetro de entrada (id estudiante).
   * @param idCurso parámetro de entrada (id curso).
   * @returns resultado de tipo {@code Observable<boolean>}.
   */
  verificarMatricula(idEstudiante: number, idCurso: number): Observable<boolean> {
    const params = new HttpParams()
      .set('idEstudiante', idEstudiante)
      .set('idCurso', idCurso);

    return this.http.get<boolean>(`${this.apiUrl}/verificar`, { params });
  }
}
