/**
 * Archivo fuente TypeScript: app/components/seccion/seccion.component.ts
 * Implementa la lógica y tipado del módulo seccion component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeccionService } from '../../services/seccion.service';
import { CursoService } from '../../services/curso.service';
import { DocenteDashboardService } from '../../services/docente-dashboard.service';
import { Seccion } from '../../models/seccion.model';
import { CommonModule } from '@angular/common';
import { DocenteHeaderComponent } from '../docente-header/docente-header.component';

interface CursoRendimiento {
  /** Estado interno o propiedad para nombre curso. */
  nombreCurso: string;
  /** Estado interno o propiedad para calificacion. */
  calificacion: number;
  /** Estado interno o propiedad para total estudiantes. */
  totalEstudiantes: number;
  /** Estado interno o propiedad para visualizaciones. */
  visualizaciones: number;
  /** Estado interno o propiedad para porcentaje. */
  porcentaje: number;
}

interface ActividadReciente {
  /** Estado interno o propiedad para estudiante. */
  estudiante: string;
  /** Estado interno o propiedad para accion. */
  accion: string;
  /** Estado interno o propiedad para curso. */
  curso: string;
  /** Estado interno o propiedad para tiempo. */
  tiempo: string;
}

/**
 * Componente Angular responsable de la vista e interacción de Seccion Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-seccion',
  imports: [CommonModule, DocenteHeaderComponent],
  templateUrl: './seccion.component.html',
  styleUrl: './seccion.component.css'
})
export class SeccionComponent implements OnInit {

  idCurso!: number;
  idDocente!: number;

  /** Estado interno o propiedad para secciones. */
  secciones: Seccion[] = [];

  // Métricas reales
  totalEstudiantes: number = 0;
  /** Estado interno o propiedad para calificacion promedio. */
  calificacionPromedio: number = 0.0;
  /** Estado interno o propiedad para certificados emitidos. */
  certificadosEmitidos: number = 0;
  /** Estado interno o propiedad para visualizaciones totales. */
  visualizacionesTotales: number = 0;
  /** Estado interno o propiedad para cursos rendimiento. */
  cursosRendimiento: CursoRendimiento[] = [];
  /** Estado interno o propiedad para actividades recientes. */
  actividadesRecientes: ActividadReciente[] = [];

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private route: ActivatedRoute,
    private seccionService: SeccionService,
    private cursoService: CursoService,
    private dashboardService: DocenteDashboardService,
    private router: Router
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.idCurso = Number(this.route.snapshot.paramMap.get('id'));

    const storedDocenteId = localStorage.getItem('idDocente');
    if (storedDocenteId) {
      this.idDocente = Number(storedDocenteId);
    }
    
    this.seccionService.listarSeccionesPorCurso(this.idCurso)
      .subscribe(data => (this.secciones = data));

    if (this.idDocente) {
      this.cargarMetricasReales();
    }
  }

  /**
   * Carga metricas reales.
   */
  cargarMetricasReales(): void {
    // 1. Cargar cursos reales del docente
    this.cursoService.listarCursosPorDocente(this.idDocente).subscribe({
      next: (cursos) => {
        if (!cursos || cursos.length === 0) {
          this.totalEstudiantes = 0;
          this.cursosRendimiento = [];
          return;
        }

        // 2. Cargar ranking de estudiantes por curso
        this.dashboardService.getRankingCursos(this.idDocente).subscribe({
          next: (ranking) => {
            const rankingNorm = this.normalizarRanking(ranking);
            let sumEstudiantes = 0;

            this.cursosRendimiento = cursos.map(curso => {
              const r = rankingNorm.find(item => item.nombreCurso?.toLowerCase() === curso.nombreCurso?.toLowerCase());
              const cantEstudiantes = r ? Number(r.totalEstudiantes) || 0 : 0;
              sumEstudiantes += cantEstudiantes;
              return {
                nombreCurso: curso.nombreCurso,
                calificacion: 0.0,
                totalEstudiantes: cantEstudiantes,
                visualizaciones: 0,
                porcentaje: cantEstudiantes > 0 ? Math.min(100, Math.round((cantEstudiantes / (sumEstudiantes || 1)) * 100)) : 0
              };
            });

            this.totalEstudiantes = sumEstudiantes;
          },
          error: () => {
            this.totalEstudiantes = 0;
            this.cursosRendimiento = cursos.map(c => ({
              nombreCurso: c.nombreCurso,
              calificacion: 0.0,
              totalEstudiantes: 0,
              visualizaciones: 0,
              porcentaje: 0
            }));
          }
        });

        // 3. Cargar certificados emitidos
        this.dashboardService.getCertificadosPorCurso(this.idDocente).subscribe({
          next: (certificados) => {
            if (Array.isArray(certificados) && certificados.length > 0) {
              this.certificadosEmitidos = certificados.reduce((acc, curr) => {
                const cant = Array.isArray(curr) ? (Number(curr[1]) || 0) : (Number(curr.cantidad) || 0);
                return acc + cant;
              }, 0);
            } else {
              this.certificadosEmitidos = 0;
            }
          },
          error: () => {
            this.certificadosEmitidos = 0;
          }
        });
      },
      error: () => {
        this.totalEstudiantes = 0;
        this.certificadosEmitidos = 0;
        this.cursosRendimiento = [];
      }
    });
  }

  /**
   * Normalizar ranking.
   * @param data parámetro de entrada (data).
   * @returns resultado de tipo {@code any[]}.
   */
  private normalizarRanking(data: any[]): any[] {
    if (!data || !Array.isArray(data)) return [];
    return data.map((item: any) => {
      if (Array.isArray(item)) {
        return { nombreCurso: item[0], totalEstudiantes: item[1] };
      }
      return item;
    });
  }

  /**
   * Navegar registrar seccion.
   */
  navegarRegistrarSeccion(): void {
    this.router.navigate([`/curso/${this.idCurso}/registrar-seccion`]);
  }

  /**
   * Navegar actualizar seccion.
   * @param idSeccion parámetro de entrada (id seccion).
   */
  navegarActualizarSeccion(idSeccion: number): void {
    this.router.navigate(['/actualizar-seccion', idSeccion]);
  }

  /**
   * Navegar leccion.
   * @param idSeccion parámetro de entrada (id seccion).
   */
  navegarLeccion(idSeccion: number) {
    localStorage.setItem('idCursoActual', this.idCurso.toString());
    this.router.navigate(['/leccion/seccion', idSeccion]);
  }

  /**
   * Volver al panel de cursos.
   */
  volverAlPanelDeCursos(): void {
    const id = this.idDocente || Number(localStorage.getItem('idDocente'));
    if (id) {
      this.router.navigate([`/docente/${id}`]);
    } else {
      this.router.navigate(['/']);
    }
  }
  
  /**
   * Elimina seccion.
   * @param idSeccion parámetro de entrada (id seccion).
   */
  eliminarSeccion(idSeccion: number): void {
    if (confirm('Estas seguro de eliminar esta seccion?')) {
      this.seccionService.eliminarSeccion(idSeccion).subscribe({
        next: (respuesta) => {
          this.seccionService.listarSeccionesPorCurso(this.idCurso)
              .subscribe(data => this.secciones = data);
        },
        error: (err) => {
          alert('No se pudo eliminar seccion');
        }
      });
    }
  }

}