/**
 * Definición de modelo de datos (interface) para Estudiante en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Estudiante {
  /** Propiedad que representa id estudiante (number). */
  idEstudiante: number;
  /** Propiedad que representa id persona (number). */
  idPersona: number;
  /** Propiedad que representa nivel educativo (string). */
  nivelEducativo: string;
  /** Propiedad que representa estado (number). */
  estado: number;
}