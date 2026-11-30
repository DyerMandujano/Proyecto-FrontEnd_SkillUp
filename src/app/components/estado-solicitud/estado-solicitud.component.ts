/**
 * Archivo fuente TypeScript: app/components/estado-solicitud/estado-solicitud.component.ts
 * Implementa la lógica y tipado del módulo estado solicitud component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnDestroy, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { SolicitudPagoService, obtenerUrlComprobante } from '../../services/solicitud-pago.service';
import { SolicitudPagoResponse } from '../../models/admin.models';
import { LoginResponse } from '../../models/login-response.model';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

/**
 * Componente Angular responsable de la vista e interacción de Estado Solicitud Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-estado-solicitud',
  standalone: true,
  imports: [CommonModule, RouterModule, BrandLogoComponent],
  templateUrl: './estado-solicitud.component.html',
  styleUrl: './estado-solicitud.component.css'
})
export class EstadoSolicitudComponent implements OnInit, OnDestroy {

  /** Estado interno o propiedad para current user. */
  currentUser: LoginResponse | null = null;
  /** Estado interno o propiedad para id estudiante. */
  idEstudiante: number = 0;
  /** Estado interno o propiedad para solicitudes. */
  solicitudes: SolicitudPagoResponse[] = [];
  /** Estado interno o propiedad para cargando. */
  cargando: boolean = true;
  /** Estado interno o propiedad para error. */
  error: string | null = null;
  /** Estado interno o propiedad para cargando comprobante id. */
  cargandoComprobanteId: number | null = null;
  /** Estado interno o propiedad para comprobante urls. */
  private comprobanteUrls: string[] = [];

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private authService: AuthService,
    private solicitudPagoService: SolicitudPagoService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.currentUser.rol === 'estudiante') {
      this.idEstudiante = this.currentUser.idRolEspecifico || 0;
    }

    if (!this.idEstudiante && isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem('idEstudiante');
      if (stored) {
        this.idEstudiante = Number(stored);
      }
    }

    this.cargarSolicitudes();
  }

  /**
   * Carga solicitudes.
   */
  cargarSolicitudes(): void {
    if (!this.idEstudiante) {
      this.cargando = false;
      this.error = 'No se encontró el ID del estudiante.';
      return;
    }

    this.cargando = true;
    this.error = null;

    this.solicitudPagoService.listarPorEstudiante(this.idEstudiante).subscribe({
      next: (data) => {
        this.solicitudes = data || [];
        this.cargando = false;
      },
      error: (err) => {
        this.cargando = false;
        this.error = 'Error al cargar las solicitudes. Por favor reintenta.';
      }
    });
  }

  /**
   * Cantidad pendientes.
   * @returns resultado de tipo {@code number}.
   */
  get cantidadPendientes(): number {
    return this.solicitudes.filter(s => s.estado === 'Pendiente').length;
  }

  /**
   * Cantidad aprobadas.
   * @returns resultado de tipo {@code number}.
   */
  get cantidadAprobadas(): number {
    return this.solicitudes.filter(s => s.estado === 'Aprobado').length;
  }

  /**
   * Cantidad rechazadas.
   * @returns resultado de tipo {@code number}.
   */
  get cantidadRechazadas(): number {
    return this.solicitudes.filter(s => s.estado === 'Rechazado').length;
  }

  /**
   * Obtiene url comprobante.
   * @param ruta parámetro de entrada (ruta).
   * @returns resultado de tipo {@code string}.
   */
  obtenerUrlComprobante(ruta: string | undefined): string {
    return obtenerUrlComprobante(ruta);
  }

  /**
   * Ver comprobante.
   * @param s parámetro de entrada (s).
   * @param event parámetro de entrada (event).
   */
  verComprobante(s: SolicitudPagoResponse, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (!s.imagen_comprobante || !isPlatformBrowser(this.platformId)) {
      return;
    }
    this.cargandoComprobanteId = s.id_solicitud;
    this.solicitudPagoService.obtenerComprobanteBlob(s.imagen_comprobante).subscribe({
      next: (blob) => {
        this.cargandoComprobanteId = null;
        const url = URL.createObjectURL(blob);
        this.comprobanteUrls.push(url);
        window.open(url, '_blank', 'noopener');
      },
      error: () => {
        this.cargandoComprobanteId = null;
        this.error = 'No se pudo descargar el comprobante seleccionado.';
      }
    });
  }

  /**
   * Ciclo de vida Angular: on destroy.
   */
  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      for (const url of this.comprobanteUrls) {
        URL.revokeObjectURL(url);
      }
    }
    this.comprobanteUrls = [];
  }

  /**
   * Volver.
   */
  volver(): void {
    if (this.idEstudiante) {
      this.router.navigate(['/visualizar-cursos', this.idEstudiante]);
    } else {
      this.router.navigate(['/']);
    }
  }
}
