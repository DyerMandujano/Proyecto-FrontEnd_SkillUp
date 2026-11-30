/**
 * Definición de modelo de datos (interface) para Persona en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Persona {
  /** Propiedad que representa nombres (string). */
  nombres: string;
  /** Propiedad que representa apellidos (string). */
  apellidos: string;
  /** Propiedad que representa dni (string). */
  dni: string;
  /** Propiedad que representa fecha nacimiento (string). */
  fecha_nacimiento: string;
  /** Propiedad que representa genero (string). */
  genero: string;
  /** Propiedad que representa celular (string | null). */
  celular?: string | null;
  /** Propiedad que representa correo recuperacion (string | null). */
  correo_recuperacion?: string | null;
}

/**
 * Definición de modelo de datos (interface) para Usuario en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Usuario {
  /** Propiedad que representa username (string). */
  username: string;
  /** Propiedad que representa contrasenia (string). */
  contrasenia: string;
  /** Propiedad que representa rol (string). */
  rol: string;
}

/**
 * Definición de modelo de datos (interface) para Estudiante en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Estudiante {
  /** Propiedad que representa nivel educativo (string). */
  nivel_educativo: string;
}

/**
 * Definición de modelo de datos (interface) para Docente en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface Docente {
  /** Propiedad que representa especialidad (string). */
  especialidad: string;
  /** Propiedad que representa grado academico (string). */
  grado_academico: string;
}

/**
 * Definición de modelo de datos (interface) para Registro Request en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface RegistroRequest {
  /** Propiedad que representa persona (Persona). */
  persona: Persona;
  /** Propiedad que representa usuario (Usuario). */
  usuario: Usuario;
  /** Propiedad que representa estudiante (Estudiante | null). */
  estudiante: Estudiante | null;
  /** Propiedad que representa docente (Docente | null). */
  docente: Docente | null;
}