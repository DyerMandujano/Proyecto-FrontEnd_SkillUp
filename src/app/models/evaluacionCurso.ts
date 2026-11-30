/**
 * Definición de modelo de datos (interface) para Evaluacion Curso en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface EvaluacionCurso {
  /** Propiedad que representa id pregunta (number). */
  idPregunta: number;
  /** Propiedad que representa enunciado (string). */
  enunciado: string;
  /** Propiedad que representa opcion1 (string). */
  opcion1: string;
  /** Propiedad que representa opcion2 (string). */
  opcion2: string;
  /** Propiedad que representa opcion3 (string). */
  opcion3: string;
  /** Propiedad que representa id op1 (number). */
  idOp1: number;
  /** Propiedad que representa id op2 (number). */
  idOp2: number;
  /** Propiedad que representa id op3 (number). */
  idOp3: number;
}

/**
 * Definición de modelo de datos (interface) para Detalle Pregunta Resultado en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface DetallePreguntaResultado {
  /** Propiedad que representa id pregunta (number). */
  idPregunta: number;
  /** Propiedad que representa id op seleccionada (number). */
  idOpSeleccionada: number;
  /** Propiedad que representa Verifica si es correcta (boolean). */
  esCorrecta: boolean;
  /** Propiedad que representa id op correcta (number). */
  idOpCorrecta?: number;
}

/**
 * Definición de modelo de datos (interface) para Evaluacion Resultado en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface EvaluacionResultado {
  /** Propiedad que representa total preguntas (number). */
  totalPreguntas: number;
  /** Propiedad que representa correctas (number). */
  correctas: number;
  /** Propiedad que representa incorrectas (number). */
  incorrectas: number;
  contador: string; // ej. "5/6"
  /** Propiedad que representa puntaje total (number). */
  puntajeTotal: number;
  /** Propiedad que representa puntaje maximo (number). */
  puntajeMaximo: number;
  /** Propiedad que representa aprobado (boolean). */
  aprobado: boolean;
  /** Propiedad que representa intentos restantes (number). */
  intentosRestantes: number;
  /** Propiedad que representa cuenta deshabilitada (boolean). */
  cuentaDeshabilitada: boolean;
  /** Propiedad que representa mensaje (string). */
  mensaje: string;
  /** Propiedad que representa detalles (DetallePreguntaResultado[]). */
  detalles: DetallePreguntaResultado[];
}

/**
 * Definición de modelo de datos (interface) para Evaluacion Estado en el frontend SkillUp.
 * @module SkillUpFrontend
 */
export interface EvaluacionEstado {
  /** Propiedad que representa id seccion (number). */
  idSeccion: number;
  /** Propiedad que representa id curso (number). */
  idCurso: number;
  /** Propiedad que representa nombre curso (string). */
  nombreCurso?: string;
  /** Propiedad que representa total preguntas (number). */
  totalPreguntas: number;
  /** Propiedad que representa intentos restantes (number). */
  intentosRestantes: number;
  /** Propiedad que representa ya aprobado (boolean). */
  yaAprobado: boolean;
  /** Propiedad que representa cuenta deshabilitada (boolean). */
  cuentaDeshabilitada: boolean;
  /** Propiedad que representa mensaje (string). */
  mensaje: string;
}