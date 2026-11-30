/**
 * Definición de modelo de datos (interface) para Evaluacion en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Evaluacion {
  /** Propiedad que representa id evaluacion (number). */
  idEvaluacion: number;
  /** Propiedad que representa id seccion (number). */
  idSeccion: number;
  /** Propiedad que representa titulo (string). */
  titulo: string;
  /** Propiedad que representa fecha creacion (string). */
  fechaCreacion: string;
  /** Propiedad que representa estado (number). */
  estado: number;
}