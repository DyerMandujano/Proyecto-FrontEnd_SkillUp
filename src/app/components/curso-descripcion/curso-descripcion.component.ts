/**
 * Archivo fuente TypeScript: app/components/curso-descripcion/curso-descripcion.component.ts
 * Implementa la lógica y tipado del módulo curso descripcion component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router'; 
import { CursoService } from '../../services/curso.service';
import { SeccionService } from '../../services/seccion.service';
import { LeccionService } from '../../services/leccion.service';
import { Curso } from '../../models/curso.model';
import { Seccion } from '../../models/seccion.model';
import { Leccion } from '../../models/leccion.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstudianteService } from '../../services/estudiante.service';
import { MatriculaService } from '../../services/matricula.service';
import { ReseniaService, ReseniaCurso } from '../../services/resenia.service';
import { AuthService } from '../../services/auth.service';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

/**
 * Componente Angular responsable de la vista e interacción de Curso Descripcion Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-curso-descripcion',
  templateUrl: './curso-descripcion.component.html',
  styleUrls: ['./curso-descripcion.component.css'],
  imports: [CommonModule, RouterLink, FormsModule, BrandLogoComponent]
})
export class CursoDescripcionComponent implements OnInit {
  /** Estado interno o propiedad para curso. */
  curso: Curso | null = null;
  /** Estado interno o propiedad para secciones. */
  secciones: Seccion[] = [];
  /** Estado interno o propiedad para lecciones por seccion. */
  leccionesPorSeccion: { [key: number]: Leccion[] } = {};
  cursoId!: number;
  /** Estado interno o propiedad para cargando. */
  cargando: boolean = true;
  /** Estado interno o propiedad para error. */
  error: string = '';
  
  // Estado de Autenticación y Matrícula
  estaAutenticado: boolean = false;
  /** Estado interno o propiedad para usuario actual. */
  usuarioActual: any = null;
  /** Estado interno o propiedad para id estudiante. */
  idEstudiante: number | null = null;
  /** Estado interno o propiedad para esta matriculado. */
  estaMatriculado: boolean = false;

  // Estado HU-20: Reseñas
  listaResenias: ReseniaCurso[] = [];
  /** Estado interno o propiedad para calificacion seleccionada. */
  calificacionSeleccionada: number = 0;
  /** Estado interno o propiedad para comentario resenia. */
  comentarioResenia: string = '';
  /** Estado interno o propiedad para enviando resenia. */
  enviandoResenia: boolean = false;
  /** Estado interno o propiedad para mensaje exito resenia. */
  mensajeExitoResenia: string | null = null;
  /** Estado interno o propiedad para mensaje error resenia. */
  mensajeErrorResenia: string | null = null;
  /** Estado interno o propiedad para promedio calificacion. */
  promedioCalificacion: number = 5.0;
  /** Estado interno o propiedad para total resenias. */
  totalResenias: number = 0;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private route: ActivatedRoute,
    private router: Router, 
    private cursoService: CursoService,
    private seccionService: SeccionService,
    private leccionService: LeccionService,
    private estudianteService: EstudianteService,
    private matriculaService: MatriculaService,
    private reseniaService: ReseniaService,
    private authService: AuthService
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit() {
    this.cursoId = +this.route.snapshot.paramMap.get('id')!;
    localStorage.setItem('cursoId', this.cursoId.toString());

    // 1. Validar estrictamente la sesión activa mediante AuthService
    this.estaAutenticado = this.authService.isLoggedIn();
    this.usuarioActual = this.authService.getCurrentUser();

    // 2. Solo si el usuario ha iniciado sesión válidamente, verificamos si es estudiante y si está matriculado
    if (this.estaAutenticado && this.usuarioActual) {
      const rol = (this.usuarioActual.rol || '').toLowerCase().trim();
      if (rol === 'estudiante') {
        this.idEstudiante = this.usuarioActual.idRolEspecifico || null;
      }
      
      if (this.idEstudiante) {
        this.verificarMatriculaActual();
      } else {
        this.estaMatriculado = false;
      }
    } else {
      // Usuario visitante / no autenticado
      this.idEstudiante = null;
      this.estaMatriculado = false;
    }
    
    this.cargarCurso();
    this.cargarResenias();
  }

  /**
   * Verifica matricula actual.
   */
  verificarMatriculaActual() {
    if (this.estaAutenticado && this.idEstudiante && this.cursoId) {
      this.matriculaService.verificarMatricula(this.idEstudiante, this.cursoId).subscribe({
        next: (matriculado) => {
          this.estaMatriculado = matriculado;
        },
        error: () => {
          this.estaMatriculado = false;
        }
      });
    } else {
      this.estaMatriculado = false;
    }
  }

  /**
   * Registra matricula.
   */
  registrarMatricula(): void {
    // Si todavía no se ha logueado, redirigir directamente al login
    if (!this.estaAutenticado || !this.idEstudiante) {
      localStorage.setItem('redirectAfterLogin', `/curso/${this.cursoId}`);
      this.router.navigate(['/login']);
      return;
    }

    // Si ya está logueado, procesar la matrícula
    this.matriculaService.insertarMatricula(this.idEstudiante, this.cursoId)
      .subscribe({
        next: (resp) => {
          this.estaMatriculado = true;
          this.router.navigate([`/curso/${this.cursoId}/lecciones`]);
        },
        error: (err) => {
          console.error('Error al matricularse en el curso:', err);
        }
      });
  }

  /**
   * Obtiene ruta panel.
   * @returns resultado de tipo {@code string}.
   */
  obtenerRutaPanel(): string {
    if (!this.usuarioActual) return '/login';
    const rol = (this.usuarioActual.rol || '').toLowerCase().trim();
    if (rol === 'docente') {
      return `/docente/${this.usuarioActual.idRolEspecifico}`;
    } else if (rol === 'admin') {
      return '/admin/dashboard';
    } else {
      return `/visualizar-cursos/${this.usuarioActual.idRolEspecifico}`;
    }
  }

  /**
   * Carga resenias.
   */
  cargarResenias() {
    this.reseniaService.listarResenias(this.cursoId).subscribe({
      next: (resenias) => {
        this.listaResenias = resenias || [];
        this.totalResenias = this.listaResenias.length;
        if (this.totalResenias > 0) {
          const suma = this.listaResenias.reduce((acc, curr) => acc + curr.calificacion, 0);
          this.promedioCalificacion = +(suma / this.totalResenias).toFixed(1);
        } else {
          this.promedioCalificacion = 5.0;
        }
      },
      error: () => {
        this.listaResenias = [];
      }
    });
  }

  /**
   * Selecciona estrellas.
   * @param puntos parámetro de entrada (puntos).
   */
  seleccionarEstrellas(puntos: number) {
    this.calificacionSeleccionada = puntos;
    this.mensajeErrorResenia = null;
  }

  /**
   * Publicar resenia.
   */
  publicarResenia() {
    this.mensajeErrorResenia = null;
    this.mensajeExitoResenia = null;

    if (!this.estaAutenticado || !this.idEstudiante) {
      this.mensajeErrorResenia = 'Debes iniciar sesión para calificar este curso.';
      return;
    }

    if (!this.estaMatriculado) {
      this.mensajeErrorResenia = 'Solo los estudiantes matriculados en este curso pueden registrar una reseña.';
      return;
    }

    if (!this.calificacionSeleccionada || this.calificacionSeleccionada < 1 || this.calificacionSeleccionada > 5) {
      this.mensajeErrorResenia = 'Por favor selecciona una puntuación de 1 a 5 estrellas para tu reseña.';
      return;
    }

    if (!this.comentarioResenia || this.comentarioResenia.trim().length === 0) {
      this.mensajeErrorResenia = 'El comentario de la reseña no puede estar vacío.';
      return;
    }

    this.enviandoResenia = true;
    this.reseniaService.registrarResenia(this.cursoId, {
      idEstudiante: this.idEstudiante,
      calificacion: this.calificacionSeleccionada,
      comentario: this.comentarioResenia.trim()
    }).subscribe({
      next: (reseniaCreada) => {
        this.enviandoResenia = false;
        this.mensajeExitoResenia = '¡Tu reseña ha sido publicada con éxito!';
        this.comentarioResenia = '';
        this.calificacionSeleccionada = 0;
        this.cargarResenias();
      },
      error: (err) => {
        this.enviandoResenia = false;
        this.mensajeErrorResenia = err.error || err.error?.message || 'Error al publicar la reseña.';
      }
    });
  }

  /**
   * Carga curso.
   */
  cargarCurso() {
    this.cargando = true;
    this.cursoService.obtenerCursoPorId(this.cursoId).subscribe({
      next: (curso) => {
        this.curso = curso;
        this.cargarSecciones();
      },
      error: (error) => {
        this.error = 'Error al cargar el curso';
        this.cargando = false;
      }
    });
  }

  /**
   * Carga secciones.
   */
  cargarSecciones() {
    this.seccionService.listarSeccionesPorCurso(this.cursoId).subscribe({
      next: (secciones) => {
        this.secciones = secciones;
        this.cargarLeccionesPorSeccion();
      },
      error: (error) => {
        this.cargando = false;
      }
    });
  }

  /**
   * Carga lecciones por seccion.
   */
  cargarLeccionesPorSeccion() {
    let seccionesCargadas = 0;
    
    if (this.secciones.length === 0) {
      this.cargando = false;
      return;
    }

    this.secciones.forEach(seccion => {
      this.leccionService.listarLeccionesPorSeccion(seccion.idSeccion).subscribe({
        next: (lecciones) => {
          this.leccionesPorSeccion[seccion.idSeccion] = lecciones;
          seccionesCargadas++;
          
          if (seccionesCargadas === this.secciones.length) {
            this.cargando = false;
          }
        },
        error: (error) => {
          seccionesCargadas++;
          if (seccionesCargadas === this.secciones.length) {
            this.cargando = false;
          }
        }
      });
    });
  }

  /**
   * Obtiene lecciones by seccion.
   * @param seccionId parámetro de entrada (seccion id).
   * @returns resultado de tipo {@code Leccion[]}.
   */
  getLeccionesBySeccion(seccionId: number): Leccion[] {
    return this.leccionesPorSeccion[seccionId] || [];
  }

  /** Estado interno o propiedad para imagen seleccionada. */
  imagenSeleccionada: string | null = null;

  /**
   * Selecciona imagen.
   * @param img parámetro de entrada (img).
   */
  seleccionarImagen(img: string): void {
    this.imagenSeleccionada = img;
  }

  /**
   * Obtiene url imagen.
   * @param imagen parámetro de entrada (imagen).
   * @returns resultado de tipo {@code string}.
   */
  obtenerUrlImagen(imagen: string | null | undefined): string {
    return this.cursoService.obtenerUrlImagen(imagen);
  }

  /**
   * Manejar error imagen.
   * @param event parámetro de entrada (event).
   */
  manejarErrorImagen(event: Event): void {
    this.cursoService.manejarErrorImagen(event);
  }
}
