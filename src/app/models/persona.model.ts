/**
 * Definición de modelo de datos (interface) para Persona en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Persona {
  /** Propiedad que representa id persona (number). */
  idPersona: number;
  /** Propiedad que representa nombres (string). */
  nombres: string;
  /** Propiedad que representa apellidos (string). */
  apellidos: string;
  /** Propiedad que representa dni (string). */
  dni: string;
  /** Propiedad que representa fecha de nacimiento (string). */
  fechaDeNacimiento: string; 
  /** Propiedad que representa fecha nacimiento (string). */
  fecha_nacimiento?: string;
  /** Propiedad que representa genero (string). */
  genero: string;
  /** Propiedad que representa estado (number). */
  estado: number;
  /** Propiedad que representa celular (string | null). */
  celular?: string | null;
  /** Propiedad que representa correo recuperacion (string | null). */
  correo_recuperacion?: string | null;
}
