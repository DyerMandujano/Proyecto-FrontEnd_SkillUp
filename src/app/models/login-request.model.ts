/**
 * Definición de modelo de datos (interface) para Login Request en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface LoginRequest {
  /** Propiedad que representa username (string). */
  username: string;
  /** Propiedad que representa contrasenia (string). */
  contrasenia: string;
}