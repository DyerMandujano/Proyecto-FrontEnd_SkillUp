/**
 * Archivo fuente TypeScript: app/components/leccion/leccion.component.ts
 * Implementa la lógica y tipado del módulo leccion component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Leccion } from '../../models/leccion.model';
import { LeccionService } from '../../services/leccion.service';
import { DocenteHeaderComponent } from '../docente-header/docente-header.component';

/**
 * Componente Angular responsable de la vista e interacción de Leccion Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-leccion',
  standalone: true,
  imports: [CommonModule, DocenteHeaderComponent],
  templateUrl: './leccion.component.html',
  styleUrl: './leccion.component.css'
})
export class LeccionComponent implements OnInit {

  idSeccion!: number;
  idCurso!: number;
  /** Estado interno o propiedad para lecciones. */
  lecciones: Leccion[] = [];
  leccionSeleccionada!: Leccion;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private route: ActivatedRoute,
    private leccionService: LeccionService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.inicializarLeccion();
    this.idSeccion = Number(this.route.snapshot.paramMap.get('id'));
    
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('idSeccionActual', this.idSeccion.toString());
      
      const idCursoGuardado = localStorage.getItem('idCursoActual');
      if (idCursoGuardado) {
        this.idCurso = +idCursoGuardado;
      }
    }

    this.cargarLecciones();
  }

  /**
   * Carga lecciones.
   */
  cargarLecciones(): void {
    if (this.idSeccion) {
      this.leccionService.listarLeccionesPorSeccion(this.idSeccion)
        .subscribe({
          next: (data: Leccion[]) => this.lecciones = data || [],
          error: (err: any) => {
            console.error('Error al cargar lecciones:', err);
          }
        });
    }
  }

  /**
   * Inicializar leccion.
   */
  inicializarLeccion(): void {
    this.leccionSeleccionada = {
      idLeccion: 0,
      idSeccion: 0,
      nombreLeccion: '',
      duracion: 0,
      ordenLeccion: 0,
      estado: 1,
      urlVideo: '',
      materiales: [] 
    };
  }

  /**
   * Navegar registrar leccion.
   */
  navegarRegistrarLeccion(): void {
    this.router.navigate([`/seccion/${this.idSeccion}/registrar-leccion`]);
  }

  /**
   * Navegar actualizar leccion.
   * @param idLeccion parámetro de entrada (id leccion).
   */
  navegarActualizarLeccion(idLeccion: number): void {
    this.router.navigate(['/actualizar-leccion', idLeccion]);
  }

  /**
   * Volver asecciones.
   */
  volverASecciones(): void {
    if (this.idCurso) {
      this.router.navigate([`/seccion/curso/${this.idCurso}`]);
    } else {
      this.router.navigate(['/panel-docente']); 
    }
  }

  /**
   * Elimina leccion.
   * @param idLeccion parámetro de entrada (id leccion).
   */
  eliminarLeccion(idLeccion: number): void {
    if (confirm('Estas seguro de eliminar esta Leccion?')) {
      this.leccionService.eliminarLeccion(idLeccion).subscribe({
        next: (respuesta: any) => {
          this.cargarLecciones();
        },
        error: (err: any) => {
          alert('No se pudo eliminar la leccion');
        }
      });
    }
  }
}