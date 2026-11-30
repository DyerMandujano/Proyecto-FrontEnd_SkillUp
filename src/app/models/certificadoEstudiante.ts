/**
 * Definición de modelo de datos (interface) para Certificado Curso en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface CertificadoCurso {
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa nombre curso (string). */
  nombreCurso: string;
  /** Propiedad que representa duracion min (number). */
  duracionMin: number;
  /** Propiedad que representa id estudiante (number). */
  idEstudiante: number;
  /** Propiedad que representa codigo certificado (string). */
  codigoCertificado: string;
  /** Propiedad que representa fecha emision (string). */
  fechaEmision: string;
}