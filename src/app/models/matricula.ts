/**
 * Definición de modelo de datos (interface) para Matricula en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Matricula {
  /** Propiedad que representa id matricula (number). */
  idMatricula: number;
  /** Propiedad que representa id estudiante (number). */
  idEstudiante: number;
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa fecha matricula (string). */
  fechaMatricula: string;
  /** Propiedad que representa estado (number). */
  estado: number;
}