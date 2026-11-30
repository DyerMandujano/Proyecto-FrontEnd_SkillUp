/**
 * Definición de modelo de datos (interface) para Login Response en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface LoginResponse {
  /** Propiedad que representa username (string). */
  username: string;
  /** Propiedad que representa rol (string). */
  rol: string;
  /** Propiedad que representa nombre completo (string). */
  nombreCompleto: string;
  /** Propiedad que representa token (string). */
  token: string;
  /** Propiedad que representa id usuario (number). */
  idUsuario: number;
  /** Propiedad que representa id persona (number). */
  idPersona: number;
  /** Propiedad que representa id rol especifico (number | null). */
  idRolEspecifico: number | null;
}