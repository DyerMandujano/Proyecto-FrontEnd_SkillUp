/**
 * Definición de modelo de datos (interface) para Curso No Matricula en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface CursoNoMatricula {
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa nombre curso (number). */
  nombreCurso: number;
  /** Propiedad que representa nivel (string). */
  nivel: string;
  /** Propiedad que representa duracion min (number). */
  duracionMin: number;
  /** Propiedad que representa imagen curso1 (string). */
  imagenCurso1: string;
  /** Propiedad que representa imagen curso2 (string). */
  imagenCurso2: string;
}