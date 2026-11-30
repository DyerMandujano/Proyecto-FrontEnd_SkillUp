/**
 * Definición de modelo de datos (interface) para Curso Matricula en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface CursoMatricula {
  /** Propiedad que representa id estudiante (number). */
  idEstudiante: number;
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa nombre curso (number). */
  nombreCurso: number;
  /** Propiedad que representa nivel (string). */
  nivel: string;
  /** Propiedad que representa duracion min (string). */
  duracionMin: string;
  /** Propiedad que representa imagen curso1 (string). */
  imagenCurso1: string;
  /** Propiedad que representa imagen curso2 (string). */
  imagenCurso2: string;
}