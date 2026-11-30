/**
 * Archivo fuente TypeScript: app/components/curso/registrar-curso/registrar-curso.component.ts
 * Implementa la lógica y tipado del módulo registrar curso component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso } from '../../../models/curso.model';
import { CursoService } from '../../../services/curso.service';
import { DocenteHeaderComponent } from '../../docente-header/docente-header.component';

/**
 * Componente Angular responsable de la vista e interacción de Registrar Curso Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-registrar-curso',
  standalone: true,
  imports: [CommonModule, FormsModule, DocenteHeaderComponent],
  templateUrl: './registrar-curso.component.html',
  styleUrl: './registrar-curso.component.css'
})
export class RegistrarCursoComponent implements OnInit {
  idDocente!: number;
  nuevoCurso: Curso = {
    idCurso: 0,
    idDocente: 0,
    idCategoria: 0,
    nombreCurso: '',
    descripcion: '',
    resumen: '',
    nivel: '',
    duracionMin: 0,
    fechaPublicacion: '',
    imagenCurso1: '',
    imagenCurso2: '',
    estado: 1
  };

  categorias = [
    { id: 1, nombre: 'Gasfiteria' },
    { id: 2, nombre: 'Construccion' },
    { id: 3, nombre: 'Electricidad' },
    { id: 4, nombre: 'Carpinteria' },
    { id: 5, nombre: 'Soldadura' }
  ];

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private route: ActivatedRoute,
    private cursoService: CursoService,
    private router: Router
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.idDocente = Number(this.route.snapshot.paramMap.get('id'));
    this.nuevoCurso.idDocente = this.idDocente;
  }

  /**
   * Registra curso.
   */
  registrarCurso(): void {
    this.nuevoCurso.fechaPublicacion = new Date().toISOString().split('T')[0];

    this.cursoService.insertarCurso(this.nuevoCurso).subscribe({
      next: (mensaje) => {
        alert(mensaje);
        this.router.navigate(['/docente', this.idDocente]);
      },
      error: (err) => {
        alert('Error al registrar el curso.');
      }
    });
  }

  /** Estado interno o propiedad para subiendo imagen1. */
  subiendoImagen1: boolean = false;
  /** Estado interno o propiedad para subiendo imagen2. */
  subiendoImagen2: boolean = false;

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

  /**
   * Maneja el evento file selected.
   * @param event parámetro de entrada (event).
   * @param tipo parámetro de entrada (tipo).
   */
  onFileSelected(event: any, tipo: number): void {
    const file: File = event.target.files[0];
    if (!file) return;

    if (tipo === 1) {
      this.subiendoImagen1 = true;
    } else {
      this.subiendoImagen2 = true;
    }

    this.cursoService.subirImagen(file).subscribe({
      next: (res) => {
        if (tipo === 1) {
          this.nuevoCurso.imagenCurso1 = res.fileName;
          this.subiendoImagen1 = false;
        } else {
          this.nuevoCurso.imagenCurso2 = res.fileName;
          this.subiendoImagen2 = false;
        }
      },
      error: () => {
        if (tipo === 1) {
          this.nuevoCurso.imagenCurso1 = file.name;
          this.subiendoImagen1 = false;
        } else {
          this.nuevoCurso.imagenCurso2 = file.name;
          this.subiendoImagen2 = false;
        }
      }
    });
  }

  /**
   * Cancela.
   */
  cancelar(): void {
    this.router.navigate(['/docente', this.idDocente]);
  }
}
