/**
 * Definición de modelo de datos (interface) para Material en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Material {
  /** Propiedad que representa id material (number). */
  idMaterial?: number;
  /** Propiedad que representa url material (string). */
  urlMaterial?: string;
  /** Propiedad que representa nombre archivo (string). */
  nombreArchivo?: string;
  /** Propiedad que representa archivo fisico (File). */
  archivoFisico?: File;
  /** Propiedad que representa cambiando (boolean). */
  _cambiando?: boolean;
  /** Propiedad que representa url original (string). */
  _urlOriginal?: string;
}