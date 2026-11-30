/**
 * Archivo fuente TypeScript: app/components/estudiante/visualizar-cursos/visualizar-cursos.component.ts
 * Implementa la lógica y tipado del módulo visualizar cursos component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { CursoMatricula } from '../../../models/CursoMatricula';
import { CursoNoMatricula } from '../../../models/CursoNoMatricula';
import { Persona } from '../../../models/persona.model';
import { LoginResponse } from '../../../models/login-response.model';
import { SolicitudPagoResponse } from '../../../models/admin.models';

import { EstudianteService } from '../../../services/estudiante.service';
import { AuthService } from '../../../services/auth.service';
import { AdminService } from '../../../services/admin.service';
import { UsuarioService } from '../../../services/usuario.service';
import { CursoService } from '../../../services/curso.service';
import { SolicitudPagoService } from '../../../services/solicitud-pago.service';
import { BrandLogoComponent } from '../../brand-logo/brand-logo.component';
// Versión sin CSS incrustado (la CSP bloquea esos <style>); la hoja se carga en angular.json
import Swal from 'sweetalert2/dist/sweetalert2.esm.js';

declare var bootstrap: any;

/**
 * Componente Angular responsable de la vista e interacción de Visualizar Cursos Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-visualizar-cursos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, BrandLogoComponent], 
  templateUrl: './visualizar-cursos.component.html',
  styleUrl: './visualizar-cursos.component.css'
})
export class VisualizarCursosComponent implements OnInit {

  idEstudiante!: number;
  /** Estado interno o propiedad para cursos. */
  cursos: CursoMatricula[] = [];
  /** Estado interno o propiedad para cursos no m. */
  cursosNoM: CursoNoMatricula[] = [];

  /** Estado interno o propiedad para current user. */
  currentUser: LoginResponse | null = null;
  /** Estado interno o propiedad para profile data. */
  profileData: Persona | null = null;
  /** Estado interno o propiedad para success message. */
  successMessage: string | null = null;
  /** Estado interno o propiedad para error message. */
  errorMessage: string | null = null;
  /** Estado interno o propiedad para confirm username. */
  confirmUsername: string = '';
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
  /** Estado interno o propiedad para config modal. */
  configModal: any; 

  // Restricciones de cuenta por evaluación
  cuentaDeshabilitada: boolean = false;
  /** Estado interno o propiedad para tiene solicitud pendiente. */
  tieneSolicitudPendiente: boolean = false;
  /** Estado interno o propiedad para solicitudes. */
  solicitudes: SolicitudPagoResponse[] = [];
  /** Estado interno o propiedad para ultima solicitud. */
  ultimaSolicitud: SolicitudPagoResponse | null = null;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private route: ActivatedRoute,
    private estudianteService: EstudianteService,
    private router: Router,
    private authService: AuthService,
    private usuarioService: UsuarioService,
    private adminService: AdminService,
    private cursoService: CursoService,
    private solicitudPagoService: SolicitudPagoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Primer nombre.
   * @returns resultado de tipo {@code string}.
   */
  public get primerNombre(): string {
    if (this.currentUser && this.currentUser.nombreCompleto) {
      return this.currentUser.nombreCompleto.split(' ')[0];
    }
    return '...';
  }

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.calcularMaxFechaNacimiento();
    this.currentUser = this.authService.getCurrentUser();

    if (!this.currentUser) {
      this.authService.logout();
      this.router.navigate(['/login']);
      return;
    }

    this.loadProfileData(this.currentUser.idPersona);

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.idEstudiante = +id;
        
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('idEstudiante', this.idEstudiante.toString());
        }
        
        this.obtenerCursosPorEstudiante(this.idEstudiante);
        this.obtenerCursosSinMatricula(this.idEstudiante);
        this.verificarEstadoCuenta(this.idEstudiante);
      }
    });

    if (isPlatformBrowser(this.platformId)) {
      const modalElement = document.getElementById('configModal');
      if (modalElement) {
        this.configModal = new bootstrap.Modal(modalElement);
      }
    }
  }

  /**
   * Verifica estado cuenta.
   * @param id parámetro de entrada (id).
   */
  verificarEstadoCuenta(id: number): void {
    this.solicitudPagoService.listarPorEstudiante(id).subscribe({
      next: (data) => {
        this.solicitudes = data || [];
        if (this.solicitudes.length > 0) {
          this.ultimaSolicitud = this.solicitudes[0];
          this.tieneSolicitudPendiente = this.solicitudes.some(s => s.estado === 'Pendiente');
          if (this.tieneSolicitudPendiente) {
            this.cuentaDeshabilitada = true;
          }
        }
      },
      error: () => {}
    });
  }

  /**
   * Intentar ver curso.
   * @param idCurso parámetro de entrada (id curso).
   */
  intentarVerCurso(idCurso: number): void {
    if (this.cuentaDeshabilitada) {
      Swal.fire({
        icon: 'warning',
        title: 'Acceso Restringido',
        text: 'Tu cuenta se encuentra deshabilitada o en proceso de reactivación. No puedes matricularte ni ver nuevos cursos hasta la aprobación del administrador.',
        confirmButtonColor: '#1565C0'
      });
      return;
    }
    this.router.navigate(['/curso', idCurso]);
  }

  /**
   * Obtiene cursos por estudiante.
   * @param id parámetro de entrada (id).
   */
  obtenerCursosPorEstudiante(id: number): void {
    this.estudianteService.obtenerCursosMatricula(id).subscribe({
      next: (data) => { this.cursos = data; },
      error: (err) => { }
    });
  }

  /**
   * Obtiene cursos sin matricula.
   * @param id parámetro de entrada (id).
   */
  obtenerCursosSinMatricula(id: number): void {
    this.cursoService.listarCursosSinMatriculaporEstu(id).subscribe({
      next: (data) => { this.cursosNoM = data; },
      error: (err) => { }
    });
  }

  /**
   * Ir amis certificados.
   */
  irAMisCertificados(): void {
    let idEstudiante = 0;
    if (isPlatformBrowser(this.platformId)) {
       idEstudiante = Number(localStorage.getItem('idEstudiante'));
    }

    if (!idEstudiante) {
      return;
    }
    this.router.navigate(['/certificados/estudiante', idEstudiante]);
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
        if (this.profileData && this.profileData.estado === 0) {
          this.cuentaDeshabilitada = true;
        }
        this.validarFechaNacimiento();
      },
      error: (err: any) => { this.errorMessage = 'Error al cargar tu perfil.'; }
    });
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
        this.errorMessage = null;
        if (this.configModal) this.configModal.hide(); 
        if (this.currentUser) {
          this.currentUser.nombreCompleto = `${datosActualizados.nombres} ${datosActualizados.apellidos}`;
          this.authService.saveSession(this.currentUser); 
        }
      },
      error: (err: any) => { 
        this.guardandoPerfil = false;
        this.errorMessage = err.error?.mensaje || err.error?.message || (typeof err.error === 'string' ? err.error : 'Error al actualizar el perfil.');
        this.successMessage = null;
      }
    });
  }

  /**
   * Maneja el evento logout.
   */
  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
  
  /**
   * Maneja el evento delete account.
   */
  onDeleteAccount(): void {
    if (!this.currentUser) return;
    if (this.confirmUsername !== this.currentUser.username) {
      this.errorMessage = "El nombre de usuario no coincide.";
      return;
    }
    this.eliminandoCuenta = true;
    this.adminService.cambiarEstadoUsuario(this.currentUser.idUsuario, 0).subscribe({
      next: () => {
        this.eliminandoCuenta = false;
        alert('Tu cuenta de estudiante ha sido dada de baja exitosamente.');
        this.onLogout();
      },
      error: (err) => {
        this.eliminandoCuenta = false;
        this.errorMessage = err.error?.message || 'Error al procesar la baja de la cuenta.';
      }
    });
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