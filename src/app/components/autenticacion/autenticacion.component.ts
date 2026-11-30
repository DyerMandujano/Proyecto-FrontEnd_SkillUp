/**
 * Archivo fuente TypeScript: app/components/autenticacion/autenticacion.component.ts
 * Implementa la lógica y tipado del módulo autenticacion component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, AfterViewInit, Inject, PLATFORM_ID, OnDestroy } from '@angular/core'; 
import { isPlatformBrowser, CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/login-request.model';
import { RegistroRequest } from '../../models/registro-request.model';

/**
 * Componente Angular responsable de la vista e interacción de Autenticacion Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-autenticacion',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './autenticacion.component.html',
  styleUrls: ['./autenticacion.component.css']
})
export class AutenticacionComponent implements AfterViewInit, OnDestroy {

  loginData: LoginRequest = {
    username: '',
    contrasenia: ''
  };
  registerData = {
    nombres: '',
    apellidos: '',
    dni: '',
    username: '',
    contrasenia: '',
    confirmar_contrasenia: '',
    fecha_nacimiento: '',
    genero: '',
    rol: '',
    celular: '',
    correo_recuperacion: '',
    nivel_educativo: '',
    especialidad: '',
    grado_academico: ''
  };

  /** Estado interno o propiedad para Inicia sesión error. */
  loginError: string | null = null;
  /** Estado interno o propiedad para registro exitoso. */
  registroExitoso: string | null = null;
  /** Estado interno o propiedad para registro error. */
  registroError: string | null = null;
  /** Estado interno o propiedad para dni error. */
  dniError: string | null = null;
  /** Estado interno o propiedad para nombre error. */
  nombreError: string | null = null;
  /** Estado interno o propiedad para apellido error. */
  apellidoError: string | null = null;
  /** Estado interno o propiedad para username error. */
  usernameError: string | null = null;
  /** Estado interno o propiedad para celular error. */
  celularError: string | null = null;
  /** Estado interno o propiedad para correo recuperacion error. */
  correoRecuperacionError: string | null = null;
  /** Estado interno o propiedad para fecha nacimiento error. */
  fechaNacimientoError: string | null = null;
  /** Estado interno o propiedad para password mismatch error. */
  passwordMismatchError: string | null = null;
  /** Estado interno o propiedad para genero error. */
  generoError: string | null = null;
  /** Estado interno o propiedad para rol error. */
  rolError: string | null = null;

  /** Estado interno o propiedad para nombre touched. */
  nombreTouched: boolean = false;
  /** Estado interno o propiedad para apellido touched. */
  apellidoTouched: boolean = false;
  /** Estado interno o propiedad para dni touched. */
  dniTouched: boolean = false;
  /** Estado interno o propiedad para username touched. */
  usernameTouched: boolean = false;
  /** Estado interno o propiedad para celular touched. */
  celularTouched: boolean = false;
  /** Estado interno o propiedad para correo recuperacion touched. */
  correoRecuperacionTouched: boolean = false;
  /** Estado interno o propiedad para password touched. */
  passwordTouched: boolean = false;
  /** Estado interno o propiedad para Confirma password touched. */
  confirmarPasswordTouched: boolean = false;
  /** Estado interno o propiedad para fecha nacimiento touched. */
  fechaNacimientoTouched: boolean = false;
  /** Estado interno o propiedad para genero touched. */
  generoTouched: boolean = false;
  /** Estado interno o propiedad para rol touched. */
  rolTouched: boolean = false;

  /** Estado interno o propiedad para Muestra contrasenia. */
  mostrarContrasenia: boolean = false;
  /** Estado interno o propiedad para Muestra confirmar contrasenia. */
  mostrarConfirmarContrasenia: boolean = false;
  /** Estado interno o propiedad para Muestra login contrasenia. */
  mostrarLoginContrasenia: boolean = false;

  // --- SEGURIDAD: Bloqueo de 1 minuto tras 3 intentos fallidos (POR USUARIO) ---
  intentosPorUsuario: { [usuario: string]: number } = {};
  /** Estado interno o propiedad para usuario bloqueado. */
  usuarioBloqueado: string = '';
  /** Estado interno o propiedad para bloqueado por minuto. */
  bloqueadoPorMinuto: boolean = false;
  /** Estado interno o propiedad para segundos restantes bloqueo. */
  segundosRestantesBloqueo: number = 60;
  /** Estado interno o propiedad para intervalo bloqueo. */
  private intervaloBloqueo: any = null;

  // --- SEGURIDAD: CAPTCHA Anti-IA / Anti-Bot interactivo ---
  mostrarCaptcha: boolean = false;
  /** Estado interno o propiedad para captcha texto. */
  captchaTexto: string = '';
  /** Estado interno o propiedad para captcha ingresado. */
  captchaIngresado: string = '';
  /** Estado interno o propiedad para captcha error. */
  captchaError: string | null = null;
  /** Estado interno o propiedad para captcha valido. */
  captchaValido: boolean = false;

  // Mensaje de éxito al redirigir al login
  mensajeExitoLogin: string | null = null;
  /** Estado interno o propiedad para cargando login. */
  cargandoLogin: boolean = false;

  // --- HU-22: Recuperación de Contraseña ---
  modalRecuperarAbierto: boolean = false;
  /** Estado interno o propiedad para paso recuperar. */
  pasoRecuperar: number = 1;
  /** Estado interno o propiedad para identificador recuperar. */
  identificadorRecuperar: string = '';
  /** Estado interno o propiedad para codigo otp recuperar. */
  codigoOtpRecuperar: string = '';
  /** Estado interno o propiedad para mensaje info recuperar. */
  mensajeInfoRecuperar: string | null = null;
  /** Estado interno o propiedad para segundos reenvio. */
  segundosReenvio: number = 0;
  /** Estado interno o propiedad para intervalo reenvio. */
  private intervaloReenvio: any = null;
  /** Estado interno o propiedad para usuario encontrado. */
  usuarioEncontrado: string = '';
  /** Estado interno o propiedad para nueva contrasenia recuperar. */
  nuevaContraseniaRecuperar: string = '';
  /** Estado interno o propiedad para Confirma contrasenia recuperar. */
  confirmarContraseniaRecuperar: string = '';
  /** Estado interno o propiedad para recuperar password touched. */
  recuperarPasswordTouched: boolean = false;
  /** Estado interno o propiedad para recuperar confirmar touched. */
  recuperarConfirmarTouched: boolean = false;
  /** Estado interno o propiedad para Muestra nueva clave. */
  mostrarNuevaClave: boolean = false;
  /** Estado interno o propiedad para Muestra confirmar clave. */
  mostrarConfirmarClave: boolean = false;
  /** Estado interno o propiedad para cargando recuperar. */
  cargandoRecuperar: boolean = false;
  /** Estado interno o propiedad para error recuperar. */
  errorRecuperar: string | null = null;
  /** Estado interno o propiedad para exito recuperar. */
  exitoRecuperar: string | null = null;

  // Fecha máxima para asegurar edad mínima (12 años)
  maxFechaNacimiento: string = '';
  /** Estado interno o propiedad para min fecha nacimiento. */
  minFechaNacimiento: string = '1900-01-01';

  /** Estado interno o propiedad para dni error timeout. */
  private dniErrorTimeout: any = null;
  /** Estado interno o propiedad para registro error timeout. */
  private registroErrorTimeout: any = null;
  /** Estado interno o propiedad para registro exitoso timeout. */
  private registroExitosoTimeout: any = null;

  /**
   * Verifica si es usuario actual bloqueado.
   * @returns resultado de tipo {@code boolean}.
   */
  get esUsuarioActualBloqueado(): boolean {
    const usuarioActual = (this.loginData.username || '').trim().toLowerCase();
    return this.bloqueadoPorMinuto && this.usuarioBloqueado === usuarioActual;
  }

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private authService: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object 
  ) {
    const hoy = new Date();
    const fechaMax = new Date(hoy.getFullYear() - 12, hoy.getMonth(), hoy.getDate());
    const anioMax = fechaMax.getFullYear();
    const mes = String(fechaMax.getMonth() + 1).padStart(2, '0');
    const dia = String(fechaMax.getDate()).padStart(2, '0');
    this.maxFechaNacimiento = `${anioMax}-${mes}-${dia}`;
  }

  /**
   * Ciclo de vida Angular: on destroy.
   */
  ngOnDestroy(): void {
    if (this.dniErrorTimeout) clearTimeout(this.dniErrorTimeout);
    if (this.registroErrorTimeout) clearTimeout(this.registroErrorTimeout);
    if (this.registroExitosoTimeout) clearTimeout(this.registroExitosoTimeout);
    if (this.intervaloBloqueo) clearInterval(this.intervaloBloqueo);
    if (this.intervaloReenvio) clearInterval(this.intervaloReenvio);
  }

  /**
   * Asigna dni error.
   * @param mensaje parámetro de entrada (mensaje).
   */
  setDniError(mensaje: string): void {
    this.dniError = mensaje;
    if (this.dniErrorTimeout) clearTimeout(this.dniErrorTimeout);
    this.dniErrorTimeout = setTimeout(() => {
      this.dniError = null;
    }, 15000);
  }

  /**
   * Asigna registro error.
   * @param mensaje parámetro de entrada (mensaje).
   */
  setRegistroError(mensaje: string): void {
    this.registroError = mensaje;
    if (this.registroErrorTimeout) clearTimeout(this.registroErrorTimeout);
    this.registroErrorTimeout = setTimeout(() => {
      this.registroError = null;
    }, 15000);

    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const errorEl = document.querySelector('.contenedor-registro .mensaje-error-general');
        if (errorEl) {
          errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }

  /**
   * Asigna registro exitoso.
   * @param mensaje parámetro de entrada (mensaje).
   */
  setRegistroExitoso(mensaje: string): void {
    this.registroExitoso = mensaje;
    if (this.registroExitosoTimeout) clearTimeout(this.registroExitosoTimeout);
    this.registroExitosoTimeout = setTimeout(() => {
      this.registroExitoso = null;
    }, 15000);
  }

  /**
   * Solo letras.
   * @param event parámetro de entrada (event).
   * @returns resultado de tipo {@code boolean}.
   */
  soloLetras(event: KeyboardEvent): boolean {
    if (['Backspace', 'Tab', 'Enter', 'ArrowLeft', 'ArrowRight', 'Delete'].includes(event.key)) {
      return true;
    }
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]$/;
    if (!regex.test(event.key)) {
      event.preventDefault();
      return false;
    }
    return true;
  }

  /**
   * Solo numeros.
   * @param event parámetro de entrada (event).
   * @returns resultado de tipo {@code boolean}.
   */
  soloNumeros(event: KeyboardEvent): boolean {
    if (['Backspace', 'Tab', 'Enter', 'ArrowLeft', 'ArrowRight', 'Delete'].includes(event.key)) {
      return true;
    }
    const regex = /^[0-9]$/;
    if (!regex.test(event.key)) {
      event.preventDefault();
      return false;
    }
    return true;
  }

  /**
   * Maneja el evento nombre input.
   */
  onNombreInput(): void {
    this.nombreTouched = true;
    this.validarNombre();
  }

  /**
   * Valida nombre.
   */
  validarNombre(): void {
    const nom = this.registerData.nombres ? this.registerData.nombres.trim() : '';
    if (!nom) {
      this.nombreError = "Por favor, escribe tus nombres (este campo es obligatorio).";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/.test(nom)) {
      this.nombreError = "Solo se permiten letras y espacios (sin números ni símbolos especiales).";
    } else if (nom.length < 2) {
      this.nombreError = "El nombre debe tener al menos 2 letras.";
    } else {
      this.nombreError = null;
    }
  }

  /**
   * Maneja el evento apellido input.
   */
  onApellidoInput(): void {
    this.apellidoTouched = true;
    this.validarApellido();
  }

  /**
   * Valida apellido.
   */
  validarApellido(): void {
    const ape = this.registerData.apellidos ? this.registerData.apellidos.trim() : '';
    if (!ape) {
      this.apellidoError = "Por favor, escribe tus apellidos (este campo es obligatorio).";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/.test(ape)) {
      this.apellidoError = "Solo se permiten letras y espacios (sin números ni símbolos especiales).";
    } else if (ape.length < 2) {
      this.apellidoError = "El apellido debe tener al menos 2 letras.";
    } else {
      this.apellidoError = null;
    }
  }

  /**
   * Maneja el evento dni input.
   */
  onDniInput(): void {
    this.dniTouched = true;
    if (this.registerData.dni) {
      this.registerData.dni = this.registerData.dni.replace(/\D/g, '').slice(0, 8);
    }
    this.validarDni();
  }

  /**
   * Valida dni.
   */
  validarDni(): void {
    const dni = this.registerData.dni ? this.registerData.dni.trim() : '';
    if (!dni) {
      this.dniError = "El DNI es obligatorio para validar tu identidad.";
    } else if (dni.length !== 8) {
      this.dniError = `El DNI debe tener exactamente 8 dígitos numéricos (has escrito ${dni.length} de 8).`;
    } else {
      this.dniError = null;
    }
  }

  /**
   * Maneja el evento celular input.
   */
  onCelularInput(): void {
    this.celularTouched = true;
    if (this.registerData.celular) {
      this.registerData.celular = this.registerData.celular.replace(/\D/g, '').slice(0, 9);
    }
    this.validarCelular();
  }

  /**
   * Valida celular.
   */
  validarCelular(): void {
    const cel = this.registerData.celular ? this.registerData.celular.trim() : '';
    if (!cel) {
      // Es opcional
      this.celularError = null;
    } else if (!cel.startsWith('9')) {
      this.celularError = "El número celular debe comenzar con el dígito 9 (Perú).";
    } else if (cel.length !== 9) {
      this.celularError = `El número celular debe tener exactamente 9 dígitos (has escrito ${cel.length} de 9).`;
    } else {
      this.celularError = null;
    }
  }

  /**
   * Maneja el evento correo recuperacion input.
   */
  onCorreoRecuperacionInput(): void {
    this.correoRecuperacionTouched = true;
    this.validarCorreoRecuperacion();
  }

  /**
   * Valida correo recuperacion.
   */
  validarCorreoRecuperacion(): void {
    const correo = this.registerData.correo_recuperacion ? this.registerData.correo_recuperacion.trim() : '';
    if (!correo) {
      this.correoRecuperacionError = null;
    } else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(correo) || correo.includes('..')) {
      this.correoRecuperacionError = 'Ingresa un correo electrónico válido (ej: tu.nombre@gmail.com).';
    } else {
      this.correoRecuperacionError = null;
    }
  }
/*
  onUsernameInput(): void {
    this.usernameTouched = true;
    this.validarUsername();
  }

  validarUsername(): void {
    const usr = this.registerData.username ? this.registerData.username.trim() : '';
    if (!usr) {
      this.usernameError = "Por favor ingresa un correo o nombre de usuario válido.";
    } else if (usr.length < 3) {
      this.usernameError = "El usuario o correo debe tener al menos 3 caracteres.";
    } else {
      this.usernameError = null;
    }
  }
*/
  esMayorDeEdad(fechaStr: string): boolean {
    if (!fechaStr) return false;
    const partes = fechaStr.split('-');
    if (partes.length !== 3) return false;
    const anio = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10) - 1;
    const dia = parseInt(partes[2], 10);
    if (isNaN(anio) || isNaN(mes) || isNaN(dia) || anio < 1900) return false;
    const cumple = new Date(anio, mes, dia);
    if (cumple.getFullYear() !== anio || cumple.getMonth() !== mes || cumple.getDate() !== dia) {
      return false;
    }
    const hoy = new Date();
    let edad = hoy.getFullYear() - cumple.getFullYear();
    const m = hoy.getMonth() - cumple.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < cumple.getDate())) {
      edad--;
    }
    return edad >= 12;
  }

  /**
   * Maneja el evento fecha nacimiento change.
   */
  onFechaNacimientoChange(): void {
    this.fechaNacimientoTouched = true;
    this.validarFechaNacimiento();
  }

  /**
   * Valida fecha nacimiento.
   */
  validarFechaNacimiento(): void {
    if (!this.registerData.fecha_nacimiento) {
      this.fechaNacimientoError = "Por favor selecciona tu fecha de nacimiento.";
    } else if (!this.esMayorDeEdad(this.registerData.fecha_nacimiento)) {
      this.fechaNacimientoError = "Debes tener al menos 12 años cumplidos para registrarte en SkillUp.";
    } else {
      this.fechaNacimientoError = null;
    }
  }

  /**
   * Maneja el evento password input.
   */
  onPasswordInput(): void {
    this.passwordTouched = true;
    if (this.registerData.confirmar_contrasenia) {
      this.validarConfirmarPassword();
    }
  }

  /**
   * Maneja el evento confirmar password input.
   */
  onConfirmarPasswordInput(): void {
    this.confirmarPasswordTouched = true;
    this.validarConfirmarPassword();
  }

  /**
   * Valida confirmar password.
   */
  validarConfirmarPassword(): void {
    if (!this.registerData.confirmar_contrasenia) {
      this.passwordMismatchError = "Por favor confirma tu contraseña escribiéndola nuevamente.";
    } else if (this.registerData.contrasenia !== this.registerData.confirmar_contrasenia) {
      this.passwordMismatchError = "Las contraseñas no coinciden. Asegúrate de que sean idénticas.";
    } else {
      this.passwordMismatchError = null;
    }
  }

  /**
   * Valida genero.
   */
  validarGenero(): void {
    this.generoTouched = true;
    if (!this.registerData.genero) {
      this.generoError = "Por favor selecciona una opción de género.";
    } else {
      this.generoError = null;
    }
  }

  /**
   * Maneja el evento rol change.
   * @param rol parámetro de entrada (rol).
   */
  onRolChange(rol: string): void {
    this.registerData.rol = rol;
    this.rolError = null;
    this.rolTouched = false;

    if (isPlatformBrowser(this.platformId)) {
      const camposEstudianteDiv = document.getElementById('camposEstudiante');
      const camposDocenteDiv = document.getElementById('camposDocente');
      if (rol === 'estudiante') {
        if (camposEstudianteDiv) camposEstudianteDiv.style.display = 'block';
        if (camposDocenteDiv) camposDocenteDiv.style.display = 'none';
      } else if (rol === 'docente') {
        if (camposEstudianteDiv) camposEstudianteDiv.style.display = 'none';
        if (camposDocenteDiv) camposDocenteDiv.style.display = 'block';
      }
    }
  }

  /**
   * Valida rol.
   */
  validarRol(): void {
    if (!this.registerData.rol) {
      this.rolTouched = true;
      this.rolError = "Por favor selecciona si ingresarás como Estudiante o Docente.";
    } else {
      this.rolError = null;
    }
  }

  /**
   * Alterna mostrar contrasenia.
   */
  toggleMostrarContrasenia(): void {
    this.mostrarContrasenia = !this.mostrarContrasenia;
  }

  /**
   * Alterna mostrar confirmar contrasenia.
   */
  toggleMostrarConfirmarContrasenia(): void {
    this.mostrarConfirmarContrasenia = !this.mostrarConfirmarContrasenia;
  }

  /**
   * Alterna mostrar login contrasenia.
   */
  toggleMostrarLoginContrasenia(): void {
    this.mostrarLoginContrasenia = !this.mostrarLoginContrasenia;
  }

  /**
   * Password validations.
   */
  get passwordValidations() {
    const pwd = this.registerData.contrasenia || '';
    return {
      minLength: pwd.length >= 8,
      hasUpper: /[A-Z]/.test(pwd),
      hasLower: /[a-z]/.test(pwd),
      hasNumber: /[0-9]/.test(pwd),
      hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(pwd)
    };
  }

  /**
   * Recuperar password validations.
   */
  get recuperarPasswordValidations() {
    const pwd = this.nuevaContraseniaRecuperar || '';
    return {
      minLength: pwd.length >= 8,
      hasUpper: /[A-Z]/.test(pwd),
      hasLower: /[a-z]/.test(pwd),
      hasNumber: /[0-9]/.test(pwd),
      hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(pwd)
    };
  }

  /**
   * Verifica si recuperar password valid.
   * @returns resultado de tipo {@code boolean}.
   */
  get isRecuperarPasswordValid(): boolean {
    const v = this.recuperarPasswordValidations;
    return v.minLength && v.hasUpper && v.hasLower && v.hasNumber && v.hasSpecial;
  }

  /**
   * Verifica si password valid.
   * @returns resultado de tipo {@code boolean}.
   */
  get isPasswordValid(): boolean {
    const v = this.passwordValidations;
    return v.minLength && v.hasUpper && v.hasLower && v.hasNumber && v.hasSpecial;
  }

  /**
   * Activar bloqueo un minuto.
   */
  activarBloqueoUnMinuto(): void {
    this.bloqueadoPorMinuto = true;
    this.segundosRestantesBloqueo = 60;
    if (this.intervaloBloqueo) {
      clearInterval(this.intervaloBloqueo);
    }
    this.intervaloBloqueo = setInterval(() => {
      this.segundosRestantesBloqueo--;
      if (this.segundosRestantesBloqueo <= 0) {
        clearInterval(this.intervaloBloqueo);
        this.intervaloBloqueo = null;
        this.bloqueadoPorMinuto = false;
        if (this.usuarioBloqueado) {
          delete this.intentosPorUsuario[this.usuarioBloqueado];
          this.usuarioBloqueado = '';
        }
      }
    }, 1000);
  }

  /**
   * Genera captcha.
   */
  generarCaptcha(): void {
    const caracteres = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let codigo = '';
    for (let i = 0; i < 6; i++) {
      codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    this.captchaTexto = codigo;
    this.captchaIngresado = '';
    this.captchaError = null;
    this.captchaValido = false;
  }

  /**
   * Valida captcha.
   * @returns resultado de tipo {@code boolean}.
   */
  validarCaptcha(): boolean {
    if (!this.captchaIngresado || this.captchaIngresado.trim() === '') {
      this.captchaError = 'Por favor ingresa el código de seguridad CAPTCHA.';
      return false;
    }
    if (this.captchaIngresado.trim() !== this.captchaTexto) {
      this.captchaError = 'Código de seguridad incorrecto. Intenta con un nuevo código.';
      this.generarCaptcha();
      return false;
    }
    this.captchaError = null;
    this.captchaValido = true;
    return true;
  }

  /**
   * Maneja el evento captcha input.
   */
  onCaptchaInput(): void {
    if (this.captchaIngresado && this.captchaIngresado.trim() === this.captchaTexto) {
      this.captchaValido = true;
      this.captchaError = null;
    } else {
      this.captchaValido = false;
    }
  }

  /**
   * Abre modal recuperar.
   */
  abrirModalRecuperar(): void {
    this.modalRecuperarAbierto = true;
    this.pasoRecuperar = 1;
    this.identificadorRecuperar = '';
    this.codigoOtpRecuperar = '';
    this.mensajeInfoRecuperar = null;
    this.segundosReenvio = 0;
    if (this.intervaloReenvio) {
      clearInterval(this.intervaloReenvio);
      this.intervaloReenvio = null;
    }
    this.usuarioEncontrado = '';
    this.nuevaContraseniaRecuperar = '';
    this.confirmarContraseniaRecuperar = '';
    this.recuperarPasswordTouched = false;
    this.recuperarConfirmarTouched = false;
    this.mostrarNuevaClave = false;
    this.mostrarConfirmarClave = false;
    this.cargandoRecuperar = false;
    this.errorRecuperar = null;
    this.exitoRecuperar = null;
  }

  /**
   * Cierra modal recuperar.
   */
  cerrarModalRecuperar(): void {
    this.modalRecuperarAbierto = false;
    this.pasoRecuperar = 1;
    this.codigoOtpRecuperar = '';
    this.mensajeInfoRecuperar = null;
    this.segundosReenvio = 0;
    if (this.intervaloReenvio) {
      clearInterval(this.intervaloReenvio);
      this.intervaloReenvio = null;
    }
    this.errorRecuperar = null;
    this.exitoRecuperar = null;
  }

  /**
   * Alterna mostrar nueva clave.
   */
  toggleMostrarNuevaClave(): void {
    this.mostrarNuevaClave = !this.mostrarNuevaClave;
  }

  /**
   * Alterna mostrar confirmar clave.
   */
  toggleMostrarConfirmarClave(): void {
    this.mostrarConfirmarClave = !this.mostrarConfirmarClave;
  }

  /**
   * Maneja el evento codigo otp input.
   */
  onCodigoOtpInput(): void {
    if (this.codigoOtpRecuperar) {
      this.codigoOtpRecuperar = this.codigoOtpRecuperar.replace(/\D/g, '').slice(0, 6);
    }
  }

  /**
   * Verifica identificador recuperar.
   */
  verificarIdentificadorRecuperar(): void {
    if (!this.identificadorRecuperar || !this.identificadorRecuperar.trim()) {
      this.errorRecuperar = 'Por favor ingresa tu usuario, DNI o correo personal.';
      return;
    }

    this.cargandoRecuperar = true;
    this.errorRecuperar = null;

    this.authService.solicitarCodigoRecuperacion(this.identificadorRecuperar.trim()).subscribe({
      next: (resp) => {
        this.cargandoRecuperar = false;
        this.codigoOtpRecuperar = '';
        this.mensajeInfoRecuperar =
          resp.mensaje ||
          'Si existe una cuenta con un correo de recuperación registrado, enviaremos un código de verificación de 6 dígitos.';
        this.iniciarContadorReenvio();
        this.pasoRecuperar = 2;
      },
      error: (err) => {
        this.cargandoRecuperar = false;
        this.errorRecuperar = this.extraerMensajeError(
          err,
          'No se pudo procesar la solicitud de recuperación en este momento.'
        );
      }
    });
  }

  /**
   * Reenvía codigo recuperar.
   */
  reenviarCodigoRecuperar(): void {
    if (this.segundosReenvio > 0 || this.cargandoRecuperar) {
      return;
    }
    this.verificarIdentificadorRecuperar();
  }

  /**
   * Valida codigo recuperar.
   */
  validarCodigoRecuperar(): void {
    this.errorRecuperar = null;
    const codigo = (this.codigoOtpRecuperar || '').trim();
    if (!/^\d{6}$/.test(codigo)) {
      this.errorRecuperar = 'Ingresa el código de verificación de 6 dígitos enviado a tu correo.';
      return;
    }

    this.cargandoRecuperar = true;
    this.authService.validarCodigoRecuperacion(this.identificadorRecuperar.trim(), codigo).subscribe({
      next: () => {
        this.cargandoRecuperar = false;
        this.nuevaContraseniaRecuperar = '';
        this.confirmarContraseniaRecuperar = '';
        this.recuperarPasswordTouched = false;
        this.recuperarConfirmarTouched = false;
        this.pasoRecuperar = 3;
      },
      error: (err) => {
        this.cargandoRecuperar = false;
        this.errorRecuperar = this.extraerMensajeError(err, 'Código de verificación inválido o expirado.');
      }
    });
  }

  /**
   * Inicia contador reenvio.
   */
  private iniciarContadorReenvio(): void {
    if (this.intervaloReenvio) {
      clearInterval(this.intervaloReenvio);
    }
    this.segundosReenvio = 60;
    this.intervaloReenvio = setInterval(() => {
      this.segundosReenvio--;
      if (this.segundosReenvio <= 0) {
        clearInterval(this.intervaloReenvio);
        this.intervaloReenvio = null;
      }
    }, 1000);
  }

  /**
   * Extraer mensaje error.
   * @param err parámetro de entrada (err).
   * @param fallback parámetro de entrada (fallback).
   * @returns resultado de tipo {@code string}.
   */
  private extraerMensajeError(err: any, fallback: string): string {
    if (typeof err?.error === 'string' && err.error.trim()) {
      return err.error;
    }
    if (err?.error?.mensaje) {
      return err.error.mensaje;
    }
    if (err?.error?.message) {
      return err.error.message;
    }
    return fallback;
  }

  /**
   * Confirma cambio contrasenia.
   */
  confirmarCambioContrasenia(): void {
    this.errorRecuperar = null;

    const codigo = (this.codigoOtpRecuperar || '').trim();
    if (!/^\d{6}$/.test(codigo)) {
      this.errorRecuperar = 'Ingresa el código de verificación de 6 dígitos enviado a tu correo.';
      return;
    }

    if (!this.nuevaContraseniaRecuperar || this.nuevaContraseniaRecuperar.length < 8) {
      this.errorRecuperar = 'La contraseña debe tener como mínimo 8 caracteres.';
      return;
    }

    if (!/[A-Z]/.test(this.nuevaContraseniaRecuperar)) {
      this.errorRecuperar = 'La contraseña debe incluir al menos una letra mayúscula (A-Z).';
      return;
    }
    if (!/[a-z]/.test(this.nuevaContraseniaRecuperar)) {
      this.errorRecuperar = 'La contraseña debe incluir al menos una letra minúscula (a-z).';
      return;
    }
    if (!/[0-9]/.test(this.nuevaContraseniaRecuperar)) {
      this.errorRecuperar = 'La contraseña debe incluir al menos un número (0-9).';
      return;
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(this.nuevaContraseniaRecuperar)) {
      this.errorRecuperar = 'La contraseña debe incluir al menos un carácter especial o signo.';
      return;
    }

    if (this.nuevaContraseniaRecuperar !== this.confirmarContraseniaRecuperar) {
      this.errorRecuperar = 'Las contraseñas no coinciden. Asegúrate de que sean idénticas.';
      return;
    }

    this.cargandoRecuperar = true;

    this.authService.restablecerPassword({
      identificador: this.identificadorRecuperar.trim(),
      codigoOtp: codigo,
      nuevaContrasenia: this.nuevaContraseniaRecuperar,
      confirmarContrasenia: this.confirmarContraseniaRecuperar
    }).subscribe({
      next: (resp) => {
        this.cargandoRecuperar = false;
        this.exitoRecuperar = resp.mensaje || '¡Tu contraseña ha sido restablecida con éxito!';
        this.pasoRecuperar = 4;
      },
      error: (err) => {
        this.cargandoRecuperar = false;
        this.errorRecuperar = this.extraerMensajeError(
          err,
          'No se pudo restablecer la contraseña. Intenta nuevamente en unos segundos.'
        );
      }
    });
  }

  /**
   * Maneja el evento login username input.
   */
  onLoginUsernameInput(): void {
    this.loginError = null;
    this.mensajeExitoLogin = null;
    const usuarioActual = (this.loginData.username || '').trim().toLowerCase();

    // Si cambió a otro usuario diferente del bloqueado:
    if (this.usuarioBloqueado && this.usuarioBloqueado !== usuarioActual) {
      this.mostrarCaptcha = false;
      this.captchaIngresado = '';
      this.captchaError = null;
    } else if (this.usuarioBloqueado && this.usuarioBloqueado === usuarioActual && this.bloqueadoPorMinuto) {
      this.mostrarCaptcha = true;
    }
  }

  /**
   * Limpia formulario login.
   */
  limpiarFormularioLogin(): void {
    this.loginData.username = '';
    this.loginData.contrasenia = '';
    this.loginError = null;
    this.mensajeExitoLogin = null;
    this.captchaIngresado = '';
    this.captchaError = null;
    this.mostrarCaptcha = false;
    this.bloqueadoPorMinuto = false;
    this.usuarioBloqueado = '';
    if (this.intervaloBloqueo) {
      clearInterval(this.intervaloBloqueo);
      this.intervaloBloqueo = null;
    }
  }

  /**
   * Limpia formulario registro.
   */
  limpiarFormularioRegistro(): void {
    this.registerData = {
      nombres: '',
      apellidos: '',
      dni: '',
      username: '',
      contrasenia: '',
      confirmar_contrasenia: '',
      fecha_nacimiento: '',
      genero: '',
      rol: '',
      celular: '',
      correo_recuperacion: '',
      nivel_educativo: '',
      especialidad: '',
      grado_academico: ''
    };
    this.nombreTouched = false;
    this.apellidoTouched = false;
    this.dniTouched = false;
    this.usernameTouched = false;
    this.celularTouched = false;
    this.correoRecuperacionTouched = false;
    this.passwordTouched = false;
    this.confirmarPasswordTouched = false;
    this.fechaNacimientoTouched = false;
    this.generoTouched = false;
    this.rolTouched = false;

    this.dniError = null;
    this.nombreError = null;
    this.apellidoError = null;
    this.usernameError = null;
    this.celularError = null;
    this.correoRecuperacionError = null;
    this.fechaNacimientoError = null;
    this.passwordMismatchError = null;
    this.generoError = null;
    this.rolError = null;
    this.registroError = null;
    this.registroExitoso = null;

    if (isPlatformBrowser(this.platformId)) {
      const camposEstudianteDiv = document.getElementById('camposEstudiante');
      const camposDocenteDiv = document.getElementById('camposDocente');
      if (camposEstudianteDiv) camposEstudianteDiv.style.display = 'none';
      if (camposDocenteDiv) camposDocenteDiv.style.display = 'none';
      const rolEstudianteRadio = document.getElementById('rolEstudiante') as HTMLInputElement;
      const rolDocenteRadio = document.getElementById('rolDocente') as HTMLInputElement;
      if (rolEstudianteRadio) rolEstudianteRadio.checked = false;
      if (rolDocenteRadio) rolDocenteRadio.checked = false;
    }
  }

  /**
   * Ir alogin.
   */
  irALogin(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.getElementById('contenedorPrincipal')?.classList.remove('panel-derecho-activo');
    }
    this.limpiarFormularioRegistro();
    this.limpiarFormularioLogin();
  }

  /**
   * Ir aregistro.
   */
  irARegistro(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.getElementById('contenedorPrincipal')?.classList.add('panel-derecho-activo');
    }
    this.limpiarFormularioLogin();
    this.limpiarFormularioRegistro();
  }

  /**
   * Maneja el evento login submit.
   */
  onLoginSubmit() {
    this.loginError = null; 
    this.mensajeExitoLogin = null;

    const usuarioIdentificador = (this.loginData.username || '').trim().toLowerCase();

    // Bloquear SOLO si este usuario específico tiene el bloqueo de 1 minuto activo
    if (this.esUsuarioActualBloqueado) {
      this.loginError = `Campos bloqueados por seguridad. Espera ${this.segundosRestantesBloqueo} segundos para reintentar.`;
      return;
    }

    // Exigir CAPTCHA solo si el usuario bloqueado coincide
    if (this.mostrarCaptcha && this.usuarioBloqueado === usuarioIdentificador && !this.validarCaptcha()) {
      return;
    }
    
    this.cargandoLogin = true;
    this.authService.login(this.loginData).subscribe({
      next: (response: any) => {
        this.cargandoLogin = false;
        console.log('Login exitoso!', response);
        // Login exitoso: limpiar intentos del usuario
        delete this.intentosPorUsuario[usuarioIdentificador];
        this.mostrarCaptcha = false;
        this.captchaIngresado = '';
        this.bloqueadoPorMinuto = false;
        this.usuarioBloqueado = '';
        if (this.intervaloBloqueo) {
          clearInterval(this.intervaloBloqueo);
          this.intervaloBloqueo = null;
        }
        this.authService.saveSession(response);
        
        const rolNormalizado = response.rol?.toLowerCase().trim();
        if (rolNormalizado === 'docente') {
          this.router.navigate(['docente', response.idRolEspecifico]);
        } else if (rolNormalizado === 'estudiante') {
          const redirect = localStorage.getItem('redirectAfterLogin');
          if (redirect) {
            localStorage.removeItem('redirectAfterLogin');
            this.router.navigateByUrl(redirect);
          } else {
            this.router.navigate(['/visualizar-cursos', response.idRolEspecifico]);
          }
        } else if (rolNormalizado === 'admin') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (error: any) => {
        this.cargandoLogin = false;
        console.error('Error en el login:', error);
        const mensaje = this.extraerMensajeError(error, 'Credenciales incorrectas');

        // Registrar intento fallido para ESTE usuario específico (1 usuario = 3 intentos)
        this.intentosPorUsuario[usuarioIdentificador] = (this.intentosPorUsuario[usuarioIdentificador] || 0) + 1;
        const intentosDeEsteUsuario = this.intentosPorUsuario[usuarioIdentificador];

        // Verificar si el backend devolvió HTTP 429 Too Many Requests o si el mensaje indica bloqueo por 30 min
        const mensajeLower = mensaje.toLowerCase();
        const esTooManyRequests = error.status === 429;
        const esMensajeBloqueo = mensajeLower.includes('30 min') ||
                                 mensajeLower.includes('inactiva') ||
                                 mensajeLower.includes('bloqueada') ||
                                 mensajeLower.includes('3 intentos fallidos');
        const cuentaInactivaEnBD = esTooManyRequests || esMensajeBloqueo;

        if (cuentaInactivaEnBD || intentosDeEsteUsuario >= 3) {
          this.usuarioBloqueado = usuarioIdentificador;
          this.mostrarCaptcha = true;
          this.generarCaptcha();
          this.activarBloqueoUnMinuto();
          if (esMensajeBloqueo || mensajeLower.includes('deshabilitada')) {
            this.loginError = mensaje;
          } else if (esTooManyRequests) {
            this.loginError = 'Cuenta bloqueada por varios intentos, inténtelo nuevamente en 30 min.';
          } else {
            this.loginError = 'Has superado el límite de 3 intentos fallidos. Campos bloqueados por 1 minuto.';
          }
        } else {
          // Si aún le quedan intentos disponibles (ej: "Te quedan 2 intentos" o "Te queda 1 intento")
          this.mostrarCaptcha = false;
          this.bloqueadoPorMinuto = false;
          this.usuarioBloqueado = '';
          const intentosRestantes = 3 - intentosDeEsteUsuario;
          const sufijo = intentosRestantes === 1 ? 'Te queda 1 intento.' : `Te quedan ${intentosRestantes} intentos.`;
          const baseMensaje = mensaje.endsWith('.') ? mensaje.slice(0, -1) : mensaje;
          this.loginError = mensajeLower.includes('intento') ? mensaje : `${baseMensaje}. ${sufijo}`;
        }
      }
    });
  }

  /**
   * Maneja el evento register submit.
   */
  onRegisterSubmit() {
    this.nombreTouched = true;
    this.apellidoTouched = true;
    this.dniTouched = true;
    this.celularTouched = true;
    this.correoRecuperacionTouched = true;
    this.usernameTouched = true;
    this.passwordTouched = true;
    this.confirmarPasswordTouched = true;
    this.fechaNacimientoTouched = true;
    this.generoTouched = true;
    this.rolTouched = true;

    this.validarNombre();
    this.validarApellido();
    this.validarDni();
    this.validarCelular();
    this.validarCorreoRecuperacion();
    //this.validarUsername();
    this.validarFechaNacimiento();
    this.validarConfirmarPassword();
    this.validarGenero();
    this.validarRol();

    this.registroError = null;
    this.registroExitoso = null;

    if (!this.registerData.rol) {
      this.setRegistroError("Por favor, selecciona si eres Estudiante o Docente.");
      return;
    }

    if (this.nombreError) {
      this.setRegistroError(this.nombreError);
      return;
    }

    if (this.apellidoError) {
      this.setRegistroError(this.apellidoError);
      return;
    }

    if (this.dniError) {
      this.setRegistroError(this.dniError);
      return;
    }

    if (this.celularError) {
      this.setRegistroError(this.celularError);
      return;
    }

    if (this.correoRecuperacionError) {
      this.setRegistroError(this.correoRecuperacionError);
      return;
    }

    if (this.usernameError) {
      this.setRegistroError(this.usernameError);
      return;
    }

    if (!this.registerData.dni || this.registerData.dni.trim().length !== 8) {
      this.setDniError("El DNI debe tener exactamente 8 dígitos.");
      return;
    }

    if (!this.registerData.fecha_nacimiento || !this.esMayorDeEdad(this.registerData.fecha_nacimiento)) {
      this.fechaNacimientoError = "Debes tener al menos 12 años para registrarte.";
      this.setRegistroError("Debes tener al menos 12 años para registrarte.");
      return;
    }

    if (!this.isPasswordValid) {
      this.setRegistroError("La contraseña debe cumplir con todos los requisitos de seguridad.");
      return;
    }

    if (this.registerData.contrasenia !== this.registerData.confirmar_contrasenia) {
      this.passwordMismatchError = "Las contraseñas no coinciden.";
      this.setRegistroError("Las contraseñas no coinciden. Por favor, verifícalas.");
      return;
    }

    if (this.registerData.rol === 'docente') {
      if (!this.registerData.especialidad) {
        this.setRegistroError("Por favor selecciona tu Especialidad profesional.");
        return;
      }
      if (!this.registerData.grado_academico) {
        this.setRegistroError("Por favor selecciona tu Grado Académico.");
        return;
      }
    } else if (this.registerData.rol === 'estudiante') {
      if (!this.registerData.nivel_educativo) {
        this.setRegistroError("Por favor selecciona tu Nivel Educativo.");
        return;
      }
    }

    const payload: RegistroRequest = {
      persona: {
        nombres: this.registerData.nombres.trim(),
        apellidos: this.registerData.apellidos.trim(),
        dni: this.registerData.dni.trim(),
        fecha_nacimiento: this.registerData.fecha_nacimiento,
        genero: this.registerData.genero,
        celular: this.registerData.celular ? this.registerData.celular.trim() : null,
        correo_recuperacion: this.registerData.correo_recuperacion ? this.registerData.correo_recuperacion.trim() : null
      },
      usuario: {
        username: this.registerData.username.trim(),
        contrasenia: this.registerData.contrasenia,
        rol: this.registerData.rol
      },
      estudiante: this.registerData.rol === 'estudiante' ? {
        nivel_educativo: this.registerData.nivel_educativo
      } : null,
      docente: this.registerData.rol === 'docente' ? {
        especialidad: this.registerData.especialidad,
        grado_academico: this.registerData.grado_academico
      } : null
    };

    this.authService.register(payload).subscribe({
      next: (response) => {
        console.log('Registro exitoso!', response);
        // 1. Limpiar completamente los datos del formulario de registro
        this.limpiarFormularioRegistro();
        // 2. Limpiar el formulario de login
        this.limpiarFormularioLogin();
        // 3. Establecer mensaje de éxito visible en login
        this.mensajeExitoLogin = '¡Registro exitoso! Por favor inicia sesión con tu cuenta.';
        // 4. Redirigir al formulario de login
        this.irALogin();
      },
      error: (error) => {
        console.error('Error en el registro:', error);
        const mensaje = this.extraerMensajeError(error, 'Error al crear la cuenta. Verifique los datos.');

        // Mostrar SIEMPRE la alerta general en el formulario para que el usuario la vea
        this.setRegistroError(mensaje);

        // Si el error corresponde al DNI, marcarlo también puntualmente
        if (mensaje.toLowerCase().includes('dni')) {
          this.setDniError(mensaje);
        } else if (mensaje.toLowerCase().includes('celular')) {
          this.celularError = mensaje;
        } else if (mensaje.toLowerCase().includes('usuario')) {
          this.usernameError = mensaje;
        }
      }
    });
  }

  /**
   * Ciclo de vida Angular: after view init.
   */
  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const botonRegistro = document.getElementById('botonRegistro');
      const botonInicioSesion = document.getElementById('botonInicioSesion');
      const contenedorPrincipal = document.getElementById('contenedorPrincipal');
      
      botonRegistro?.addEventListener('click', () => {
        this.irARegistro();
      });
      
      botonInicioSesion?.addEventListener('click', () => {
        this.irALogin();
      });
      
      if (window.location.hash === '#registro') {
        contenedorPrincipal?.classList.add('panel-derecho-activo');
      }

      const rolEstudianteRadio = document.getElementById('rolEstudiante') as HTMLInputElement;
      const rolDocenteRadio = document.getElementById('rolDocente') as HTMLInputElement;
      
      const toggleRoleFields = () => {
        if (rolEstudianteRadio?.checked) {
          this.onRolChange('estudiante');
        } else if (rolDocenteRadio?.checked) {
          this.onRolChange('docente');
        }
      };

      rolEstudianteRadio?.addEventListener('change', toggleRoleFields);
      rolDocenteRadio?.addEventListener('change', toggleRoleFields);
    }
  }

}