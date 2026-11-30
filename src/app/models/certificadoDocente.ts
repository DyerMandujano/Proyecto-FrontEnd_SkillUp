/**
 * Definición de modelo de datos (interface) para Certificado Docente en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface CertificadoDocente {
  /** Propiedad que representa docente (string). */
  docente: string;
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa nombre curso (string). */
  nombreCurso: string;
  /** Propiedad que representa nivel (string). */
  nivel: string;
  /** Propiedad que representa estudiante (string). */
  estudiante: string;
  /** Propiedad que representa codigo certificado (string). */
  codigoCertificado: string;
  /** Propiedad que representa fecha emision (string). */
  fechaEmision: string;
}