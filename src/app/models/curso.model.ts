/**
 * Definición de modelo de datos (interface) para Curso en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Curso {
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa id docente (number). */
  idDocente: number;
  /** Propiedad que representa id categoria (number). */
  idCategoria: number;
  /** Propiedad que representa nombre curso (string). */
  nombreCurso: string;
  /** Propiedad que representa descripcion (string). */
  descripcion: string;
  /** Propiedad que representa resumen (string). */
  resumen: string;
  /** Propiedad que representa nivel (string). */
  nivel: string;
  /** Propiedad que representa duracion min (number). */
  duracionMin: number;
  /** Propiedad que representa fecha publicacion (string). */
  fechaPublicacion: string;
  /** Propiedad que representa imagen curso1 (string). */
  imagenCurso1: string;
  /** Propiedad que representa imagen curso2 (string). */
  imagenCurso2: string;
  /** Propiedad que representa estado (number). */
  estado: number;
}