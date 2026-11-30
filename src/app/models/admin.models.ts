/**
 * Definición de modelo de datos (interface) para Solicitud Pago Response en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface SolicitudPagoResponse {
  /** Propiedad que representa id solicitud (number). */
  id_solicitud: number;
  /** Propiedad que representa id estudiante (number). */
  id_estudiante: number;
  /** Propiedad que representa id usuario (number). */
  id_usuario?: number;
  /** Propiedad que representa estudiante nombre (string). */
  estudianteNombre?: string;
  /** Propiedad que representa estudiante dni (string). */
  estudianteDni?: string;
  /** Propiedad que representa username (string). */
  username?: string;
  /** Propiedad que representa num operacion (string). */
  num_operacion: string;
  /** Propiedad que representa monto (number). */
  monto: number;
  /** Propiedad que representa metodo pago (string). */
  metodo_pago: string;
  /** Propiedad que representa fecha subida (string). */
  fecha_subida?: string;
  /** Propiedad que representa fecha revision (string). */
  fecha_revision?: string;
  /** Propiedad que representa observacion (string). */
  observacion?: string;
  /** Propiedad que representa imagen comprobante (string). */
  imagen_comprobante?: string;
  estado: string; // 'Pendiente' | 'Aprobado' | 'Rechazado'
}

/**
 * Definición de modelo de datos (interface) para Usuario Admin en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface UsuarioAdmin {
  /** Propiedad que representa id usuario (number). */
  id_usuario: number;
  /** Propiedad que representa id persona (number). */
  id_persona: number;
  /** Propiedad que representa username (string). */
  username: string;
  /** Propiedad que representa dni (string). */
  dni: string;
  /** Propiedad que representa nombres (string). */
  nombres: string;
  /** Propiedad que representa apellidos (string). */
  apellidos: string;
  /** Propiedad que representa nombre completo (string). */
  nombre_completo: string;
  /** Propiedad que representa genero (string). */
  genero: string;
  /** Propiedad que representa rol (string). */
  rol: string;
  estado: number; // 1 = Activo, 0 = Inactivo
  /** Propiedad que representa fecha registro (string). */
  fecha_registro?: string;
}

/**
 * Definición de modelo de datos (interface) para Matricula Seguimiento en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface MatriculaSeguimiento {
  /** Propiedad que representa id matricula (number). */
  id_matricula: number;
  /** Propiedad que representa id estudiante (number). */
  id_estudiante: number;
  /** Propiedad que representa estudiante nombre (string). */
  estudiante_nombre: string;
  /** Propiedad que representa estudiante dni (string). */
  estudiante_dni: string;
  /** Propiedad que representa estudiante username (string). */
  estudiante_username: string;
  /** Propiedad que representa id curso (number). */
  id_curso: number;
  /** Propiedad que representa nombre curso (string). */
  nombre_curso: string;
  /** Propiedad que representa fecha matricula (string). */
  fecha_matricula: string;
  /** Propiedad que representa estado (number). */
  estado: number;
  /** Propiedad que representa estado descripcion (string). */
  estado_descripcion: string;
  /** Propiedad que representa porcentaje avance (number). */
  porcentaje_avance: number;
}
