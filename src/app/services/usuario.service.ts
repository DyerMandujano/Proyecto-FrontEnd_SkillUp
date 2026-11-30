/**
 * Archivo fuente TypeScript: app/services/usuario.service.ts
 * Implementa la lógica y tipado del módulo usuario service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Persona } from '../models/persona.model'; 
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Usuario Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private apiUrl = `${environment.apiUrl}/usuarios`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) { }

  /**
   * Obtiene perfil.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<Persona>}.
   */
  obtenerPerfil(id: number): Observable<Persona> {
    return this.http.get<Persona>(`${this.apiUrl}/perfil/${id}`);
  }

  /**
   * Actualiza perfil.
   * @param id parámetro de entrada (id).
   * @param persona parámetro de entrada (persona).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  actualizarPerfil(id: number, persona: Persona): Observable<string> {
    return this.http.put(`${this.apiUrl}/perfil/${id}`, persona, { responseType: 'text' });
  }

  /**
   * Lista personas.
   * @returns resultado de tipo {@code Observable<Persona[]>}.
   */
  listarPersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(`${this.apiUrl}/listar-personas`);
  }
}