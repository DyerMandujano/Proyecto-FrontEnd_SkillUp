/**
 * Definición de modelo de datos (interface) para Seccion en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Seccion {
  /** Propiedad que representa id seccion (number). */
  idSeccion: number;
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa nombre seccion (string). */
  nombreSeccion: string;
  /** Propiedad que representa orden seccion (number). */
  ordenSeccion: number;
  /** Propiedad que representa estado (number). */
  estado: number;
}