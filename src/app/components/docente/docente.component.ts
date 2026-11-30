/**
 * Archivo fuente TypeScript: app/components/docente/docente.component.ts
 * Implementa la lógica y tipado del módulo docente component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import {
  Component,
  OnInit,
  Inject,
  PLATFORM_ID,
  AfterViewInit,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { CursoService } from '../../services/curso.service';
import { Curso } from '../../models/curso.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AdminService } from '../../services/admin.service';
import { UsuarioService } from '../../services/usuario.service';
import { LoginResponse } from '../../models/login-response.model';
import { Persona } from '../../models/persona.model';
import { FormsModule } from '@angular/forms';
import { ExportExcelService } from '../../services/export-excel.service';
import { CertificadoCursoService } from '../../services/certificado-curso.service';
import { CertificadoDocente } from '../../models/certificadoDocente';
import { DocenteSessionService } from '../../services/docente-session.service';
import { DocenteDashboardService } from '../../services/docente-dashboard.service';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import Chart from 'chart.js/auto';

const COLORES_GRAFICOS = [
  '#4caf50', '#ff9800', '#2196f3', '#9c27b0',
  '#f44336', '#3f51b5', '#00bcd4', '#ff5722'
];

/**
 * Componente Angular responsable de la vista e interacción de Docente Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-docente',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, BrandLogoComponent],
  templateUrl: './docente.component.html',
  styleUrls: ['./docente.component.css'],
  host: { ngSkipHydration: 'true' }
})
export class DocenteComponent implements OnInit, AfterViewInit {
  @ViewChild('miGrafico', { static: false }) canvasRef!: ElementRef;

  /** Estado interno o propiedad para dashboard activo. */
  dashboardActivo: number = 1;
  /** Estado interno o propiedad para chart instance. */
  chartInstance: Chart | null = null;
  /** Estado interno o propiedad para datos tabla agrupados. */
  datosTablaAgrupados: any[] = [];
  /** Estado interno o propiedad para resumen detalle. */
  resumenDetalle: any = {};
  /** Estado interno o propiedad para cargando datos. */
  cargandoDatos: boolean = false;
  /** Estado interno o propiedad para hay datos reales. */
  hayDatosReales: boolean = false;
  /** Estado interno o propiedad para fecha actual. */
  fechaActual: Date = new Date();

  /** Estado interno o propiedad para filtro anio. */
  filtroAnio: string = 'todos';
  /** Estado interno o propiedad para filtro curso. */
  filtroCurso: string = 'todos';
  /** Estado interno o propiedad para cursos nombre. */
  cursosNombre: string[] = [];

  /** Estado interno o propiedad para filtro anio deshabilitado. */
  filtroAnioDeshabilitado: boolean = false;
  /** Estado interno o propiedad para filtro curso deshabilitado. */
  filtroCursoDeshabilitado: boolean = false;

  /** Estado interno o propiedad para chart evolucion. */
  private chartEvolucion: Chart | null = null;
  /** Estado interno o propiedad para chart distribucion. */
  private chartDistribucion: Chart | null = null;

  idDocente!: number;
  /** Estado interno o propiedad para cursos. */
  cursos: Curso[] = [];
  /** Estado interno o propiedad para nombre del docente. */
  nombreDelDocente: string = '';
  /** Estado interno o propiedad para certificados. */
  certificados: CertificadoDocente[] = [];
  /** Estado interno o propiedad para current user. */
  currentUser: LoginResponse | null = null;
  /** Estado interno o propiedad para profile data. */
  profileData: Persona | null = null;
  /** Estado interno o propiedad para max fecha nacimiento. */
  maxFechaNacimiento: string = '';
  /** Estado interno o propiedad para min fecha nacimiento. */
  minFechaNacimiento: string = '1900-01-01';
  /** Estado interno o propiedad para fecha nacimiento error. */
  fechaNacimientoError: string | null = null;
  /** Estado interno o propiedad para fecha nacimiento touched. */
  fechaNacimientoTouched: boolean = false;
  /** Estado interno o propiedad para nombres error. */
  nombresError: string | null = null;
  /** Estado interno o propiedad para apellidos error. */
  apellidosError: string | null = null;
  /** Estado interno o propiedad para guardando perfil. */
  guardandoPerfil: boolean = false;

  /** Estado interno o propiedad para nueva password. */
  nuevaPassword: string = '';
  /** Estado interno o propiedad para Confirma nueva password. */
  confirmarNuevaPassword: string = '';
  /** Estado interno o propiedad para Muestra nueva password. */
  mostrarNuevaPassword: boolean = false;
  /** Estado interno o propiedad para Muestra confirmar password. */
  mostrarConfirmarPassword: boolean = false;
  /** Estado interno o propiedad para guardando password. */
  guardandoPassword: boolean = false;
  /** Estado interno o propiedad para password success. */
  passwordSuccess: string | null = null;
  /** Estado interno o propiedad para password error. */
  passwordError: string | null = null;
  /** Estado interno o propiedad para eliminando cuenta. */
  eliminandoCuenta: boolean = false;
  /** Estado interno o propiedad para success message. */
  successMessage: string | null = null;
  /** Estado interno o propiedad para error message. */
  errorMessage: string | null = null;
  /** Estado interno o propiedad para confirm username. */
  confirmUsername: string = '';
  /** Estado interno o propiedad para config modal. */
  configModal: any;
  private reseñas: any[] = [];

  /** Estado interno o propiedad para datos certificados. */
  private datosCertificados: any[] = [];
  /** Estado interno o propiedad para datos ranking. */
  private datosRanking: any[] = [];
  /** Estado interno o propiedad para datos tendencia cert. */
  private datosTendenciaCert: any[] = [];
  /** Estado interno o propiedad para datos tendencia mat. */
  private datosTendenciaMat: any[] = [];
  /** Estado interno o propiedad para datos estudiantes. */
  private datosEstudiantes: any[] = [];

  /** Estado interno o propiedad para datos certificados filtrados. */
  private datosCertificadosFiltrados: any[] = [];
  /** Estado interno o propiedad para datos ranking filtrados. */
  private datosRankingFiltrados: any[] = [];
  /** Estado interno o propiedad para datos tendencia cert filtrados. */
  private datosTendenciaCertFiltrados: any[] = [];
  /** Estado interno o propiedad para datos tendencia mat filtrados. */
  private datosTendenciaMatFiltrados: any[] = [];
  /** Estado interno o propiedad para datos estudiantes filtrados. */
  private datosEstudiantesFiltrados: any[] = [];

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private docenteSessionService: DocenteSessionService,
    private cursoService: CursoService,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private usuarioService: UsuarioService,
    private adminService: AdminService,
    private excelService: ExportExcelService,
    private certificadoService: CertificadoCursoService,
    private dashboardService: DocenteDashboardService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.calcularMaxFechaNacimiento();
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser) {
      this.nombreDelDocente = this.currentUser.nombreCompleto;
      this.docenteSessionService.setNombreDocente(this.nombreDelDocente);
      this.loadProfileData(this.currentUser.idPersona);
    } else {
      this.authService.logout();
      this.router.navigate(['/login']);
      return;
    }

    this.idDocente =
      Number(this.route.snapshot.paramMap.get('idDocente')) ||
      Number(this.route.snapshot.paramMap.get('id')) ||
      this.docenteSessionService.getIdDocente() || 0;

    if (this.idDocente > 0) {
      this.docenteSessionService.setIdDocente(this.idDocente);
    }

    this.loadCursos();
    this.loadCertificados();
    this.cargarReseñas();

    if (isPlatformBrowser(this.platformId)) {
      const modalElement = document.getElementById('configModal');
      if (modalElement) {
        this.configModal = new (window as any).bootstrap.Modal(modalElement);
      }
    }
  }

  /**
   * Ciclo de vida Angular: after view init.
   */
  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.idDocente > 0) {
        this.cargarDashboard(this.dashboardActivo);
      }
    }, 500);
  }

  /**
   * Cambia dashboard.
   * @param numero parámetro de entrada (numero).
   */
  cambiarDashboard(numero: number): void {
    this.dashboardActivo = numero;
    this.actualizarEstadoFiltros(numero);
    this.cargarDashboard(numero);
  }

  /**
   * Actualiza estado filtros.
   * @param dashboard parámetro de entrada (dashboard).
   */
  private actualizarEstadoFiltros(dashboard: number): void {
    switch (dashboard) {
      case 1:
      case 2:
        this.filtroAnioDeshabilitado = true;
        this.filtroCursoDeshabilitado = false;
        break;
      case 3:
      case 4:
        this.filtroAnioDeshabilitado = false;
        this.filtroCursoDeshabilitado = true;
        break;
      case 5:
        this.filtroAnioDeshabilitado = false;
        this.filtroCursoDeshabilitado = false;
        break;
    }
  }

  /**
   * Destruir grafico.
   */
  private destruirGrafico(): void {
    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }
  }

  /**
   * Destruir graficos adicionales.
   */
  private destruirGraficosAdicionales(): void {
    if (this.chartEvolucion) {
      this.chartEvolucion.destroy();
      this.chartEvolucion = null;
    }
    if (this.chartDistribucion) {
      this.chartDistribucion.destroy();
      this.chartDistribucion = null;
    }
  }

  /**
   * Limpia canvas.
   */
  private limpiarCanvas(): void {
    if (!this.canvasRef?.nativeElement) return;
    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (!ctx) return;
    const { width, height } = this.canvasRef.nativeElement;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#F5F5F5';
    ctx.fillRect(0, 0, width, height);
    ctx.font = '16px Arial';
    ctx.fillStyle = '#616161';
    ctx.textAlign = 'center';
    ctx.fillText('No hay datos disponibles', width / 2, height / 2);
  }

  /**
   * Muestra mensaje sin datos.
   * @param mensaje parámetro de entrada (mensaje).
   */
  private mostrarMensajeSinDatos(mensaje: string): void {
    this.errorMessage = mensaje;
    setTimeout(() => (this.errorMessage = null), 5000);
  }

  /**
   * Normalizar datos.
   * @param data parámetro de entrada (data).
   * @param tipo parámetro de entrada (tipo).
   * @returns resultado de tipo {@code any[]}.
   */
  private normalizarDatos(data: any[], tipo: string): any[] {
    if (!data || !data.length) return [];
    if (data[0] && typeof data[0] === 'object' && !Array.isArray(data[0])) {
      return data;
    }
    return data.map((item: any[]) => {
      if (tipo === 'certificados') {
        return { nombreCurso: item[0], cantidad: item[1] };
      } else if (tipo === 'ranking') {
        return { nombreCurso: item[0], totalEstudiantes: item[1] };
      } else if (tipo === 'tendencia') {
        return { anio: item[0], mes: item[1], cantidad: item[2] };
      } else if (tipo === 'estudiantes') {
        return { nombreCurso: item[0], totalEstudiantes: item[1], anio: item[2], mes: item[3] };
      }
      return item;
    });
  }

  /**
   * Carga dashboard.
   * @param numero parámetro de entrada (numero).
   */
  cargarDashboard(numero: number): void {
    this.destruirGrafico();
    this.destruirGraficosAdicionales();
    this.actualizarEstadoFiltros(numero);

    this.cargandoDatos = true;
    this.hayDatosReales = false;

    switch (numero) {
      case 1:
        this.dashboardService.getCertificadosPorCurso(this.idDocente).subscribe({
          next: (data) => {
            this.cargandoDatos = false;
            const norm = this.normalizarDatos(data, 'certificados');
            if (norm.length > 0 && norm[0].cantidad > 0) {
              this.datosCertificados = norm;
              this.datosCertificadosFiltrados = [...norm];
              this.cursosNombre = norm.map((d: any) => d.nombreCurso);
              this.hayDatosReales = true;
              this.mostrarGraficoPie();
            } else {
              this.limpiarCanvas();
             // this.mostrarMensajeSinDatos('No hay certificados emitidos para este docente');
            }
          },
          error: () => {
            this.cargandoDatos = false;
            this.limpiarCanvas();
            this.mostrarMensajeSinDatos('Error al cargar certificados');
          }
        });
        break;

      case 2:
        this.dashboardService.getRankingCursos(this.idDocente).subscribe({
          next: (data) => {
            this.cargandoDatos = false;
            const norm = this.normalizarDatos(data, 'ranking');
            if (norm.length > 0 && norm[0].totalEstudiantes > 0) {
              this.datosRanking = norm;
              this.datosRankingFiltrados = [...norm];
              this.cursosNombre = norm.map((d: any) => d.nombreCurso);
              this.hayDatosReales = true;
              this.mostrarGraficoBarras();
            } else {
              this.limpiarCanvas();
              this.mostrarMensajeSinDatos('No hay estudiantes matriculados en tus cursos');
            }
          },
          error: () => {
            this.cargandoDatos = false;
            this.limpiarCanvas();
            this.mostrarMensajeSinDatos('Error al cargar ranking');
          }
        });
        break;

      case 3:
        this.dashboardService.getTendenciaCertificados(this.idDocente).subscribe({
          next: (data) => {
            this.cargandoDatos = false;
            const norm = this.normalizarDatos(data, 'tendencia');
            if (norm.length > 0 && norm[0].cantidad > 0) {
              this.datosTendenciaCert = norm;
              this.datosTendenciaCertFiltrados = [...norm];
              this.hayDatosReales = true;
              this.mostrarGraficoLineaCertificados();
            } else {
              this.limpiarCanvas();
              this.mostrarMensajeSinDatos('No hay tendencia de certificados para mostrar');
            }
          },
          error: () => {
            this.cargandoDatos = false;
            this.limpiarCanvas();
            this.mostrarMensajeSinDatos('Error al cargar tendencia');
          }
        });
        break;

      case 4:
        this.dashboardService.getTendenciaMatriculas(this.idDocente).subscribe({
          next: (data) => {
            this.cargandoDatos = false;
            const norm = this.normalizarDatos(data, 'tendencia');
            if (norm.length > 0 && norm[0].cantidad > 0) {
              this.datosTendenciaMat = norm;
              this.datosTendenciaMatFiltrados = [...norm];
              this.hayDatosReales = true;
              this.mostrarGraficoLineaMatriculas();
            } else {
              this.limpiarCanvas();
              this.mostrarMensajeSinDatos('No hay tendencia de matrículas para mostrar');
            }
          },
          error: () => {
            this.cargandoDatos = false;
            this.limpiarCanvas();
            this.mostrarMensajeSinDatos('Error al cargar tendencia');
          }
        });
        break;

      case 5:
        this.dashboardService.getEstudiantesPorCurso(this.idDocente).subscribe({
          next: (data) => {
            this.cargandoDatos = false;
            const norm = this.normalizarDatos(data, 'estudiantes');
            if (norm.length > 0 && norm[0].totalEstudiantes > 0) {
              this.datosEstudiantes = norm;
              this.datosEstudiantesFiltrados = [...norm];
              const cursosTemp: string[] = [];
              norm.forEach((item: any) => {
                if (!cursosTemp.includes(item.nombreCurso)) cursosTemp.push(item.nombreCurso);
              });
              this.cursosNombre = cursosTemp;
              this.hayDatosReales = true;
              this.procesarDatosDetalle(norm);
            } else {
              this.datosTablaAgrupados = [];
              this.resumenDetalle = {};
              this.mostrarMensajeSinDatos('No hay estudiantes matriculados en tus cursos');
            }
          },
          error: () => {
            this.cargandoDatos = false;
            this.mostrarMensajeSinDatos('Error al cargar estudiantes');
          }
        });
        break;
    }
  }

  /**
   * Muestra grafico pie.
   */
  private mostrarGraficoPie(): void {
    if (!this.canvasRef?.nativeElement || !this.datosCertificadosFiltrados.length) {
      this.limpiarCanvas();
      return;
    }
    this.chartInstance = new Chart(this.canvasRef.nativeElement, {
      type: 'pie',
      data: {
        labels: this.datosCertificadosFiltrados.map((d: any) => d.nombreCurso),
        datasets: [{
          data: this.datosCertificadosFiltrados.map((d: any) => d.cantidad),
          backgroundColor: COLORES_GRAFICOS,
          borderColor: '#FFFFFF',
          borderWidth: 2,
          hoverOffset: 8,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = (ctx.dataset.data as number[]).reduce((a, b) => a + b, 0);
                const pct = total > 0 ? Math.round((ctx.parsed / total) * 100) : 0;
                return ` ${ctx.label}: ${ctx.parsed} certificados (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }

  /**
   * Muestra grafico barras.
   */
  private mostrarGraficoBarras(): void {
    if (!this.canvasRef?.nativeElement || !this.datosRankingFiltrados.length) {
      this.limpiarCanvas();
      return;
    }
    const colores = this.datosRankingFiltrados.map((_: any, i: number) =>
      COLORES_GRAFICOS[i % COLORES_GRAFICOS.length]
    );
    this.chartInstance = new Chart(this.canvasRef.nativeElement, {
      type: 'bar',
      data: {
        labels: this.datosRankingFiltrados.map((d: any) => d.nombreCurso),
        datasets: [{
          label: 'Estudiantes matriculados',
          data: this.datosRankingFiltrados.map((d: any) => d.totalEstudiantes),
          backgroundColor: colores,
          borderColor: colores,
          borderWidth: 1,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.parsed.y} estudiantes`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 },
            grid: { color: '#E0E0E0' }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }

  /**
   * Muestra grafico linea certificados.
   */
  private mostrarGraficoLineaCertificados(): void {
    if (!this.canvasRef?.nativeElement || !this.datosTendenciaCertFiltrados.length) {
      this.limpiarCanvas();
      return;
    }
    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    this.chartInstance = new Chart(this.canvasRef.nativeElement, {
      type: 'line',
      data: {
        labels: this.datosTendenciaCertFiltrados.map((d: any) => `${meses[d.mes - 1]} ${d.anio}`),
        datasets: [{
          label: 'Certificados emitidos',
          data: this.datosTendenciaCertFiltrados.map((d: any) => d.cantidad),
          borderColor: '#2E7D32',
          backgroundColor: 'rgba(46, 125, 50, 0.12)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointBackgroundColor: '#2E7D32',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          tooltip: {
            callbacks: { label: (ctx) => ` ${ctx.parsed.y} certificados` }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 },
            grid: { color: '#E0E0E0' }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }

  /**
   * Muestra grafico linea matriculas.
   */
  private mostrarGraficoLineaMatriculas(): void {
    if (!this.canvasRef?.nativeElement || !this.datosTendenciaMatFiltrados.length) {
      this.limpiarCanvas();
      return;
    }
    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    this.chartInstance = new Chart(this.canvasRef.nativeElement, {
      type: 'line',
      data: {
        labels: this.datosTendenciaMatFiltrados.map((d: any) => `${meses[d.mes - 1]} ${d.anio}`),
        datasets: [{
          label: 'Matrículas',
          data: this.datosTendenciaMatFiltrados.map((d: any) => d.cantidad),
          borderColor: '#F57F17',
          backgroundColor: 'rgba(245, 127, 23, 0.12)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointBackgroundColor: '#F57F17',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          tooltip: {
            callbacks: { label: (ctx) => ` ${ctx.parsed.y} matrículas` }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 },
            grid: { color: '#E0E0E0' }
          },
          x: { grid: { display: false } }
        }
      }
    });
  }

  /**
   * Muestra grafico radar.
   */
  private mostrarGraficoRadar(): void {
    if (!this.canvasRef?.nativeElement || !this.datosTablaAgrupados.length) {
      this.limpiarCanvas();
      return;
    }

    const datosRadar = this.datosTablaAgrupados.map((curso: any) => {
      let crecimiento = 0;
      const estudiantes2025 = curso.estudiantesPorAnio?.[2025] || 0;
      const estudiantes2026 = curso.estudiantesPorAnio?.[2026] || 0;
      if (estudiantes2025 > 0) {
        crecimiento = Math.round(((estudiantes2026 - estudiantes2025) / estudiantes2025) * 100);
      } else if (estudiantes2026 > 0) {
        crecimiento = 100;
      }

      let satisfaccion = 75;
      if (curso.nombreCurso === 'Gasfitería Básica') satisfaccion = 92;
      else if (curso.nombreCurso === 'Gasfitería Avanzada') satisfaccion = 88;
      else if (curso.nombreCurso === 'Electricidad Domiciliaria') satisfaccion = 85;
      else if (curso.nombreCurso === 'Carpintería General') satisfaccion = 82;
      else if (curso.nombreCurso === 'Albañilería Estructural') satisfaccion = 78;

      return {
        curso: curso.nombreCurso,
        total: curso.totalEstudiantes,
        crecimiento: Math.min(crecimiento, 200),
        satisfaccion
      };
    });

    this.chartInstance = new Chart(this.canvasRef.nativeElement, {
      type: 'radar',
      data: {
        labels: datosRadar.map(d => d.curso),
        datasets: [
          {
            label: 'Total Estudiantes',
            data: datosRadar.map(d => d.total),
            backgroundColor: 'rgba(21, 101, 192, 0.2)',
            borderColor: '#1565C0',
            borderWidth: 2,
            pointBackgroundColor: '#1565C0',
            pointBorderColor: '#FFFFFF',
            pointRadius: 5,
          },
          {
            label: 'Crecimiento (%)',
            data: datosRadar.map(d => d.crecimiento),
            backgroundColor: 'rgba(46, 125, 50, 0.2)',
            borderColor: '#2E7D32',
            borderWidth: 2,
            pointBackgroundColor: '#2E7D32',
            pointBorderColor: '#FFFFFF',
            pointRadius: 5,
          },
          {
            label: 'Satisfacción (%)',
            data: datosRadar.map(d => d.satisfaccion),
            backgroundColor: 'rgba(245, 127, 23, 0.2)',
            borderColor: '#F57F17',
            borderWidth: 2,
            pointBackgroundColor: '#F57F17',
            pointBorderColor: '#FFFFFF',
            pointRadius: 5,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'top' },
          tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.raw}` } }
        },
        scales: {
          r: {
            beginAtZero: true,
            ticks: { stepSize: 50, backdropColor: 'transparent' },
            grid: { color: '#E0E0E0' },
            angleLines: { color: '#E0E0E0' },
            pointLabels: { font: { size: 12, weight: 'bold' } }
          }
        }
      }
    });
  }

  /**
   * Aplicar filtros.
   */
  aplicarFiltros(): void {
    this.destruirGrafico();

    switch (this.dashboardActivo) {
      case 1: {
        let datos = [...this.datosCertificados];
        if (this.filtroCurso !== 'todos') {
          datos = datos.filter((item: any) => item.nombreCurso === this.filtroCurso);
        }
        this.datosCertificadosFiltrados = datos;
        if (datos.length > 0) {
          this.mostrarGraficoPie();
        } else {
          this.limpiarCanvas();
          this.mostrarMensajeSinDatos('No hay certificados para el curso seleccionado');
        }
        break;
      }
      case 2: {
        let datos = [...this.datosRanking];
        if (this.filtroCurso !== 'todos') {
          datos = datos.filter((item: any) => item.nombreCurso === this.filtroCurso);
        }
        this.datosRankingFiltrados = datos;
        if (datos.length > 0) {
          this.mostrarGraficoBarras();
        } else {
          this.limpiarCanvas();
          this.mostrarMensajeSinDatos('No hay datos de ranking para el curso seleccionado');
        }
        break;
      }
      case 3: {
        let datos = [...this.datosTendenciaCert];
        if (this.filtroAnio !== 'todos') {
          datos = datos.filter((item: any) => item.anio?.toString() === this.filtroAnio);
        }
        this.datosTendenciaCertFiltrados = datos;
        if (datos.length > 0) {
          this.mostrarGraficoLineaCertificados();
        } else {
          this.limpiarCanvas();
          this.mostrarMensajeSinDatos('No hay tendencia de certificados para el año seleccionado');
        }
        break;
      }
      case 4: {
        let datos = [...this.datosTendenciaMat];
        if (this.filtroAnio !== 'todos') {
          datos = datos.filter((item: any) => item.anio?.toString() === this.filtroAnio);
        }
        this.datosTendenciaMatFiltrados = datos;
        if (datos.length > 0) {
          this.mostrarGraficoLineaMatriculas();
        } else {
          this.limpiarCanvas();
          this.mostrarMensajeSinDatos('No hay tendencia de matrículas para el año seleccionado');
        }
        break;
      }
      case 5: {
        if (!this.datosEstudiantes.length) break;
        let datos = [...this.datosEstudiantes];
        if (this.filtroAnio !== 'todos') {
          datos = datos.filter((item: any) => item.anio?.toString() === this.filtroAnio);
        }
        if (this.filtroCurso !== 'todos') {
          datos = datos.filter((item: any) => item.nombreCurso === this.filtroCurso);
        }
        this.datosEstudiantesFiltrados = datos;
        this.procesarDatosDetalle(datos);
        break;
      }
    }
  }

  /**
   * Resetear filtros.
   */
  resetearFiltros(): void {
    this.filtroAnio = 'todos';
    this.filtroCurso = 'todos';
    this.destruirGrafico();
    this.destruirGraficosAdicionales();
    switch (this.dashboardActivo) {
      case 1:
        this.datosCertificadosFiltrados = [...this.datosCertificados];
        if (this.datosCertificadosFiltrados.length) this.mostrarGraficoPie();
        else this.limpiarCanvas();
        break;
      case 2:
        this.datosRankingFiltrados = [...this.datosRanking];
        if (this.datosRankingFiltrados.length) this.mostrarGraficoBarras();
        else this.limpiarCanvas();
        break;
      case 3:
        this.datosTendenciaCertFiltrados = [...this.datosTendenciaCert];
        if (this.datosTendenciaCertFiltrados.length) this.mostrarGraficoLineaCertificados();
        else this.limpiarCanvas();
        break;
      case 4:
        this.datosTendenciaMatFiltrados = [...this.datosTendenciaMat];
        if (this.datosTendenciaMatFiltrados.length) this.mostrarGraficoLineaMatriculas();
        else this.limpiarCanvas();
        break;
      case 5:
        this.datosEstudiantesFiltrados = [...this.datosEstudiantes];
        if (this.datosEstudiantesFiltrados.length) this.procesarDatosDetalle(this.datosEstudiantes);
        break;
    }
  }

  /**
   * Crea grafico evolucion anual.
   * @param datosEvolucion parámetro de entrada (datos evolucion).
   */
  private crearGraficoEvolucionAnual(datosEvolucion: any): void {
    const canvas = document.getElementById('graficoEvolucionAnual') as HTMLCanvasElement;
    if (!canvas) return;
    if (this.chartEvolucion) this.chartEvolucion.destroy();
    if (!this.datosTablaAgrupados.length) return;

    const anios = ['2024', '2025', '2026'];
    const cursos = this.datosTablaAgrupados.map((c: any) => c.nombreCurso);

    this.chartEvolucion = new Chart(canvas, {
      type: 'line',
      data: {
        labels: anios,
        datasets: cursos.map((curso: string, i: number) => ({
          label: curso,
          data: anios.map((anio) => datosEvolucion[anio]?.[curso] || 0),
          borderColor: COLORES_GRAFICOS[i % COLORES_GRAFICOS.length],
          backgroundColor: 'transparent',
          tension: 0.3,
          fill: false,
          pointRadius: 4,
          pointBackgroundColor: COLORES_GRAFICOS[i % COLORES_GRAFICOS.length],
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { position: 'bottom' } },
        scales: {
          y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#E0E0E0' } },
          x: { grid: { display: false } }
        }
      },
    });
  }

  /**
   * Crea grafico distribucion.
   */
  private crearGraficoDistribucion(): void {
    const canvas = document.getElementById('graficoDistribucion') as HTMLCanvasElement;
    if (!canvas) return;
    if (this.chartDistribucion) this.chartDistribucion.destroy();
    if (!this.datosTablaAgrupados.length) return;

    this.chartDistribucion = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: this.datosTablaAgrupados.map((c: any) => c.nombreCurso),
        datasets: [{
          label: 'Estudiantes',
          data: this.datosTablaAgrupados.map((c: any) => c.totalEstudiantes),
          backgroundColor: this.datosTablaAgrupados.map((_: any, i: number) =>
            COLORES_GRAFICOS[i % COLORES_GRAFICOS.length]
          ),
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#E0E0E0' } },
          x: { grid: { display: false } }
        }
      },
    });
  }

  /**
   * Procesar datos detalle.
   * @param datos parámetro de entrada (datos).
   */
  procesarDatosDetalle(datos: any[]): void {
    if (!datos.length) {
      this.datosTablaAgrupados = [];
      this.resumenDetalle = {};
      return;
    }

    const agrupadoPorCurso: { [key: string]: any } = {};
    const evolucionAnual: { [key: string]: { [key: string]: number } } = {};

    datos.forEach((item: any) => {
      if (!agrupadoPorCurso[item.nombreCurso]) {
        agrupadoPorCurso[item.nombreCurso] = {
          nombreCurso: item.nombreCurso,
          totalEstudiantes: 0,
          estudiantesPorAnio: {},
        };
      }
      agrupadoPorCurso[item.nombreCurso].totalEstudiantes += item.totalEstudiantes;
      agrupadoPorCurso[item.nombreCurso].estudiantesPorAnio[item.anio] =
        (agrupadoPorCurso[item.nombreCurso].estudiantesPorAnio[item.anio] || 0) + item.totalEstudiantes;

      evolucionAnual[item.anio] = evolucionAnual[item.anio] || {};
      evolucionAnual[item.anio][item.nombreCurso] =
        (evolucionAnual[item.anio][item.nombreCurso] || 0) + item.totalEstudiantes;
    });

    const totalGeneral = Object.values(agrupadoPorCurso).reduce(
      (sum: number, curso: any) => sum + curso.totalEstudiantes, 0
    );

    this.datosTablaAgrupados = Object.values(agrupadoPorCurso).map((curso: any) => {
      const porcentaje = totalGeneral > 0 ? Math.round((curso.totalEstudiantes / totalGeneral) * 100) : 0;
      const estudiantes2025 = curso.estudiantesPorAnio[2025] || 0;
      const estudiantes2026 = curso.estudiantesPorAnio[2026] || 0;
      let variacion = 0;
      let tendencia = 'estable';
      if (estudiantes2025 > 0) {
        variacion = Math.round(((estudiantes2026 - estudiantes2025) / estudiantes2025) * 100);
        tendencia = variacion > 0 ? 'subida' : variacion < 0 ? 'bajada' : 'estable';
      }

      const reseñaCurso = this.reseñas.find(r => r.nombreCurso === curso.nombreCurso);
      const calificacion = reseñaCurso ? reseñaCurso.calificacionPromedio.toFixed(1) : 'N/A';
      const totalResenas = reseñaCurso ? reseñaCurso.totalResenas : 0;

      return {
        ...curso,
        porcentaje,
        tendencia,
        variacion: Math.abs(variacion),
        esTop: porcentaje >= 25,
        calificacionPromedio: calificacion,
        totalResenas
      };
    });

    this.datosTablaAgrupados.sort((a, b) => b.totalEstudiantes - a.totalEstudiantes);

    const totalMatriculas = datos.length;
    const estudiantesUnicos = new Set(datos.map((d: any) => `${d.nombreCurso}-${d.anio}`)).size;
    const totalCertificados = this.certificados.length;
    const tasaAprobacion = totalMatriculas > 0
      ? Math.min(Math.round((totalCertificados / totalMatriculas) * 100), 100) : 0;

    this.resumenDetalle = {
      totalEstudiantesUnicos: estudiantesUnicos,
      totalMatriculas,
      tasaAprobacion,
      promedioCalificacion: this.obtenerCalificacionPromedioGlobal(),
    };

    setTimeout(() => {
      this.mostrarGraficoRadar();
      this.crearGraficoEvolucionAnual(evolucionAnual);
      this.crearGraficoDistribucion();
    }, 100);
  }

  /**
   * Carga cursos.
   */
  loadCursos(): void {
    if (this.idDocente && this.idDocente > 0) {
      this.cursoService.listarCursosPorDocente(this.idDocente).subscribe((data: Curso[]) => {
        this.cursos = data;
      });
    }
  }

  /**
   * Carga certificados.
   */
  loadCertificados(): void {
    if (this.idDocente && this.idDocente > 0) {
      this.certificadoService.listarCertificadosPorDocente(this.idDocente).subscribe(
        (data: CertificadoDocente[]) => (this.certificados = data)
      );
    }
  }

  /**
   * Calcula max fecha nacimiento.
   */
  calcularMaxFechaNacimiento(): void {
    const hoy = new Date();
    const anioMax = hoy.getFullYear() - 12;
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    this.maxFechaNacimiento = `${anioMax}-${mes}-${dia}`;
  }

  /**
   * Verifica si es mayor de edad.
   * @param fechaStr parámetro de entrada (fecha str).
   * @returns resultado de tipo {@code boolean}.
   */
  esMayorDeEdad(fechaStr: string | undefined | null): boolean {
    if (!fechaStr) return false;
    const partes = fechaStr.split('-');
    if (partes.length !== 3) return false;
    const anio = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10) - 1;
    const dia = parseInt(partes[2], 10);
    const cumple = new Date(anio, mes, dia);
    const hoy = new Date();
    let edad = hoy.getFullYear() - cumple.getFullYear();
    const m = hoy.getMonth() - cumple.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < cumple.getDate())) {
      edad--;
    }
    return edad >= 12;
  }

  /**
   * Valida fecha nacimiento.
   * @returns resultado de tipo {@code boolean}.
   */
  validarFechaNacimiento(): boolean {
    const fecha = this.profileData?.fechaDeNacimiento;
    if (!fecha) {
      this.fechaNacimientoError = 'Por favor selecciona tu fecha de nacimiento.';
      return false;
    }
    const partes = fecha.split('-');
    if (partes.length === 3 && parseInt(partes[0], 10) < 1900) {
      this.fechaNacimientoError = 'La fecha de nacimiento no puede ser anterior a 1900.';
      return false;
    }
    if (!this.esMayorDeEdad(fecha)) {
      this.fechaNacimientoError = 'Debes tener al menos 12 años cumplidos para estar registrado en SkillUp.';
      return false;
    }
    this.fechaNacimientoError = null;
    return true;
  }

  /**
   * Maneja el evento fecha nacimiento change.
   */
  onFechaNacimientoChange(): void {
    this.fechaNacimientoTouched = true;
    this.validarFechaNacimiento();
  }

  /**
   * Valida nombres.
   * @returns resultado de tipo {@code boolean}.
   */
  validarNombres(): boolean {
    const nom = (this.profileData?.nombres || '').trim();
    if (!nom) {
      this.nombresError = 'Por favor ingresa tus nombres.';
      return false;
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/.test(nom)) {
      this.nombresError = 'Solo se permiten letras y espacios en nombres.';
      return false;
    }
    if (nom.length < 2) {
      this.nombresError = 'El nombre debe tener al menos 2 letras.';
      return false;
    }
    this.nombresError = null;
    return true;
  }

  /**
   * Valida apellidos.
   * @returns resultado de tipo {@code boolean}.
   */
  validarApellidos(): boolean {
    const ape = (this.profileData?.apellidos || '').trim();
    if (!ape) {
      this.apellidosError = 'Por favor ingresa tus apellidos.';
      return false;
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/.test(ape)) {
      this.apellidosError = 'Solo se permiten letras y espacios en apellidos.';
      return false;
    }
    if (ape.length < 2) {
      this.apellidosError = 'El apellido debe tener al menos 2 letras.';
      return false;
    }
    this.apellidosError = null;
    return true;
  }

  /**
   * Pass validations.
   */
  get passValidations() {
    const p = this.nuevaPassword || '';
    return {
      minLength: p.length >= 8,
      hasUpper: /[A-Z]/.test(p),
      hasLower: /[a-z]/.test(p),
      hasNumber: /[0-9]/.test(p),
      hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(p),
      match: !!p && p === this.confirmarNuevaPassword
    };
  }

  /**
   * Verifica si password cambio valida.
   * @returns resultado de tipo {@code boolean}.
   */
  get isPasswordCambioValida(): boolean {
    const v = this.passValidations;
    return v.minLength && v.hasUpper && v.hasLower && v.hasNumber && v.hasSpecial && v.match;
  }

  /**
   * Valida password cambio.
   */
  validarPasswordCambio(): void {
    this.passwordError = null;
    this.passwordSuccess = null;
  }

  /**
   * Maneja el evento cambiar password.
   */
  onCambiarPassword(): void {
    if (!this.isPasswordCambioValida || !this.currentUser) return;
    this.guardandoPassword = true;
    this.passwordError = null;
    this.passwordSuccess = null;

    this.authService.cambiarPasswordAutenticado({
      nuevaContrasenia: this.nuevaPassword,
      confirmarContrasenia: this.confirmarNuevaPassword
    }).subscribe({
      next: (res) => {
        this.guardandoPassword = false;
        this.passwordSuccess = res.mensaje || 'Contraseña actualizada con éxito.';
        this.nuevaPassword = '';
        this.confirmarNuevaPassword = '';
      },
      error: (err) => {
        this.guardandoPassword = false;
        this.passwordError = err.error?.mensaje || err.error?.message || 'Error al actualizar la contraseña.';
      }
    });
  }

  /**
   * Carga profile data.
   * @param idPersona parámetro de entrada (id persona).
   */
  loadProfileData(idPersona: number): void {
    this.usuarioService.obtenerPerfil(idPersona).subscribe({
      next: (data: Persona) => {
        this.profileData = data;
        const rawFecha = (data as any).fecha_nacimiento || data.fechaDeNacimiento;
        if (rawFecha) {
          if (typeof rawFecha === 'string') {
            this.profileData.fechaDeNacimiento = rawFecha.split('T')[0];
          } else {
            const d = new Date(rawFecha);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            this.profileData.fechaDeNacimiento = `${y}-${m}-${day}`;
          }
          (this.profileData as any).fecha_nacimiento = this.profileData.fechaDeNacimiento;
        }
        this.validarFechaNacimiento();
      },
      error: () => (this.errorMessage = 'Error al cargar el perfil.')
    });
  }

  cargarReseñas(): void {
    const calificacionesPorCurso: { [key: string]: number[] } = {
      'Gasfitería Básica': [5, 5, 4, 5, 5],
      'Gasfitería Avanzada': [4, 5, 4, 4],
      'Electricidad Domiciliaria': [4, 4, 5, 4],
      'Carpintería General': [4, 3, 4, 4],
      'Albañilería Estructural': [3, 4, 3]
    };

    const promedioPorCurso: { [key: string]: number } = {};
    Object.keys(calificacionesPorCurso).forEach(curso => {
      const califs = calificacionesPorCurso[curso];
      promedioPorCurso[curso] = parseFloat(
        (califs.reduce((a, b) => a + b, 0) / califs.length).toFixed(1)
      );
    });

    this.reseñas = Object.keys(promedioPorCurso).map(curso => ({
      nombreCurso: curso,
      calificacionPromedio: promedioPorCurso[curso],
      totalResenas: calificacionesPorCurso[curso].length
    }));
  }

  /**
   * Obtiene calificacion promedio global.
   * @returns resultado de tipo {@code string}.
   */
  private obtenerCalificacionPromedioGlobal(): string {
    if (!this.reseñas.length) return 'N/A';
    const suma = this.reseñas.reduce((acc, r) => acc + r.calificacionPromedio, 0);
    return (suma / this.reseñas.length).toFixed(1);
  }

  /**
   * Maneja el evento update profile.
   */
  onUpdateProfile(): void {
    if (!this.profileData) return;
    this.errorMessage = null;
    this.successMessage = null;

    const valNom = this.validarNombres();
    const valApe = this.validarApellidos();
    const valFec = this.validarFechaNacimiento();

    if (!valNom || !valApe || !valFec) {
      this.errorMessage = 'Por favor corrige los campos marcados en rojo antes de guardar.';
      return;
    }

    if (!this.profileData.genero) {
      this.errorMessage = 'Por favor selecciona un género.';
      return;
    }

    this.guardandoPerfil = true;
    const datosActualizados: Persona = {
      ...this.profileData,
      nombres: this.profileData.nombres.trim(),
      apellidos: this.profileData.apellidos.trim(),
      fechaDeNacimiento: this.profileData.fechaDeNacimiento,
      fecha_nacimiento: this.profileData.fechaDeNacimiento,
      correo_recuperacion: (this.profileData.correo_recuperacion || '').trim()
    };

    this.usuarioService.actualizarPerfil(this.profileData.idPersona, datosActualizados).subscribe({
      next: (response: string) => {
        this.guardandoPerfil = false;
        this.successMessage = response || 'Perfil actualizado correctamente.';
        if (this.configModal) this.configModal.hide();
        if (this.currentUser) {
          this.currentUser.nombreCompleto = `${datosActualizados.nombres} ${datosActualizados.apellidos}`;
          this.authService.saveSession(this.currentUser);
          this.nombreDelDocente = this.currentUser.nombreCompleto;
        }
      },
      error: (err: any) => {
        this.guardandoPerfil = false;
        this.errorMessage = err.error?.mensaje || err.error?.message || (typeof err.error === 'string' ? err.error : 'Error al actualizar el perfil.');
      }
    });
  }

  /**
   * Maneja el evento logout.
   */
  onLogout(): void {
    localStorage.removeItem('nombreDelDocente');
    this.docenteSessionService.clearNombreDocente();
    this.authService.logout();
    this.router.navigate(['/']);
  }

  /**
   * Maneja el evento delete account.
   */
  onDeleteAccount(): void {
    if (!this.currentUser) return;
    if (this.confirmUsername !== this.currentUser.username) {
      this.errorMessage = 'El nombre de usuario no coincide.';
      return;
    }
    this.eliminandoCuenta = true;
    this.adminService.cambiarEstadoUsuario(this.currentUser.idUsuario, 0).subscribe({
      next: () => {
        this.eliminandoCuenta = false;
        alert('Tu cuenta docente ha sido dada de baja exitosamente.');
        this.onLogout();
      },
      error: (err) => {
        this.eliminandoCuenta = false;
        this.errorMessage = err.error?.message || 'Error al procesar la baja de la cuenta.';
      }
    });
  }

  /**
   * Navegar registrar curso.
   */
  navegarRegistrarCurso(): void {
    this.router.navigate([`/docente/${this.idDocente}/registrar-curso`]);
  }

  /**
   * Navegar actualizar curso.
   * @param idCurso parámetro de entrada (id curso).
   */
  navegarActualizarCurso(idCurso: number): void {
    this.router.navigate(['/actualizar-curso', idCurso]);
  }

  /**
   * Navegar seccion.
   * @param idCurso parámetro de entrada (id curso).
   */
  navegarSeccion(idCurso: number): void {
    localStorage.setItem('idDocente', this.idDocente.toString());
    this.router.navigate(['/seccion/curso', idCurso]);
  }

  /**
   * Exporta excel.
   */
  exportarExcel(): void {
    this.excelService.exportAsExcelFile(this.certificados, 'Certificados_Docente');
  }

  /**
   * Elimina curso.
   * @param idCurso parámetro de entrada (id curso).
   */
  eliminarCurso(idCurso: number): void {
    if (confirm('Seguro que deseas eliminar este curso?')) {
      this.cursoService.eliminarCurso(idCurso).subscribe({
        next: () => {
          this.loadCursos();
        },
        error: () => {}
      });
    }
  }
}
