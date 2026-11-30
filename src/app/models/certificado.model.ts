/**
 * Definición de modelo de datos (interface) para Certificado en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Certificado {
  /** Propiedad que representa id certificado (number). */
  idCertificado: number;
  /** Propiedad que representa id matricula (number). */
  idMatricula: number;
  /** Propiedad que representa mensaje (string). */
  mensaje: string;
  /** Propiedad que representa codigo certificado (string). */
  codigoCertificado: string;
  /** Propiedad que representa fecha emision (string). */
  fechaEmision: string;
}