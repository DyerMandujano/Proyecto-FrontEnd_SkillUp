/**
 * Archivo fuente TypeScript: app/services/docente-session.service.ts
 * Implementa la lógica y tipado del módulo docente session service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable } from '@angular/core';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Docente Session Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class DocenteSessionService {

  private keyNombre = 'nombreDelDocente';
  private keyIdDocente = 'idDocente';

  /**
   * Asigna nombre docente.
   * @param nombre parámetro de entrada (nombre).
   */
  setNombreDocente(nombre: string): void {
    localStorage.setItem(this.keyNombre, nombre);
  }

  /**
   * Obtiene nombre docente.
   * @returns resultado de tipo {@code string}.
   */
  getNombreDocente(): string {
    return localStorage.getItem(this.keyNombre) || '';
  }

  /**
   * Asigna id docente.
   * @param id parámetro de entrada (id).
   */
  setIdDocente(id: number): void {
    if (id && id > 0) {
      localStorage.setItem(this.keyIdDocente, id.toString());
    }
  }

  /**
   * Obtiene id docente.
   * @returns resultado de tipo {@code number}.
   */
  getIdDocente(): number {
    const id = localStorage.getItem(this.keyIdDocente);
    return id ? Number(id) : 0;
  }

  /**
   * Clear nombre docente.
   */
  clearNombreDocente(): void {
    localStorage.removeItem(this.keyNombre);
    localStorage.removeItem(this.keyIdDocente);
  }
}
