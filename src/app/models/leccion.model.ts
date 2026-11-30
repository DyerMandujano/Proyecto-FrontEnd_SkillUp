/**
 * Archivo fuente TypeScript: app/models/leccion.model.ts
 * Implementa la lógica y tipado del módulo leccion model en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Material } from './material.model';

/**
 * Definición de modelo de datos (interface) para Leccion en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Leccion {
  /** Propiedad que representa id leccion (number). */
  idLeccion: number;
  /** Propiedad que representa id seccion (number). */
  idSeccion: number;
  /** Propiedad que representa nombre leccion (string). */
  nombreLeccion: string;
  /** Propiedad que representa duracion (number). */
  duracion: number;
  /** Propiedad que representa orden leccion (number). */
  ordenLeccion: number;
  /** Propiedad que representa estado (number). */
  estado: number;
  /** Propiedad que representa url video (string). */
  urlVideo: string;
  /** Propiedad que representa materiales (Material[]). */
  materiales: Material[];
  /** Propiedad que representa url subtitulos (string). */
  urlSubtitulos?: string;
  /** Propiedad que representa transcripcion texto (string). */
  transcripcionTexto?: string;
}
