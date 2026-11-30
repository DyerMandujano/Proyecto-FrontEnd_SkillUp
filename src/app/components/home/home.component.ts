/**
 * Archivo fuente TypeScript: app/components/home/home.component.ts
 * Implementa la lógica y tipado del módulo home component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../services/curso.service';
import { Curso } from '../../models/curso.model';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

interface CursoDestacado {
  /** Estado interno o propiedad para id curso. */
  idCurso: number;
  /** Estado interno o propiedad para nombre curso. */
  nombreCurso: string;
  /** Estado interno o propiedad para categoria. */
  categoria: string;
  /** Estado interno o propiedad para descripcion. */
  descripcion: string;
  /** Estado interno o propiedad para nivel. */
  nivel: string;
  /** Estado interno o propiedad para duracion min. */
  duracionMin: number;
  /** Estado interno o propiedad para estudiantes. */
  estudiantes: number;
  /** Estado interno o propiedad para rating. */
  rating: number;
  /** Estado interno o propiedad para imagen. */
  imagen: string;
}

/**
 * Componente Angular responsable de la vista e interacción de Home Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, BrandLogoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  /** Estado interno o propiedad para menu abierto. */
  menuAbierto: boolean = false;
  /** Estado interno o propiedad para texto busqueda. */
  textoBusqueda: string = '';
  /** Estado interno o propiedad para cursos destacados. */
  cursosDestacados: CursoDestacado[] = [];
  /** Estado interno o propiedad para cargando cursos. */
  cargandoCursos: boolean = true;

  // Cursos de respaldo destacados en caso de que el backend no tenga cursos cargados
  cursosDefault: CursoDestacado[] = [
    {
      idCurso: 1,
      nombreCurso: 'Java Spring Boot Avanzado',
      categoria: 'Desarrollo Backend',
      descripcion: 'Domina Spring Data JPA, Microservicios, Security JWT y procedimientos almacenados para aplicaciones empresariales.',
      nivel: 'Avanzado',
      duracionMin: 240,
      estudiantes: 1850,
      rating: 4.9,
      imagen: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80'
    },
    {
      idCurso: 2,
      nombreCurso: 'Angular Moderno & TypeScript',
      categoria: 'Desarrollo Frontend',
      descripcion: 'Aprende Standalone Components, Signals, RxJS, arquitectura escalable y consumo de APIs REST profesionales.',
      nivel: 'Intermedio',
      duracionMin: 210,
      estudiantes: 1420,
      rating: 4.8,
      imagen: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80'
    },
    {
      idCurso: 3,
      nombreCurso: 'SQL Server & Procedimientos Almacenados',
      categoria: 'Bases de Datos',
      descripcion: 'Optimización de consultas SQL, triggers, procedimientos almacenados transaccionales y modelado relacional robusto.',
      nivel: 'Intermedio',
      duracionMin: 180,
      estudiantes: 1120,
      rating: 4.9,
      imagen: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&auto=format&fit=crop&q=80'
    },
    {
      idCurso: 4,
      nombreCurso: 'Docker & Despliegue de Microservicios',
      categoria: 'DevOps & Cloud',
      descripcion: 'Contenedores Docker, Docker Compose, redes, volúmenes y despliegue continuo de servicios en la nube.',
      nivel: 'Todos los niveles',
      duracionMin: 160,
      estudiantes: 950,
      rating: 4.7,
      imagen: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=600&auto=format&fit=crop&q=80'
    }
  ];

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private cursoService: CursoService,
    private router: Router
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.cargarCursos();
  }

  /**
   * Alterna menu.
   */
  toggleMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  /**
   * Busca cursos.
   */
  buscarCursos(): void {
    const el = document.getElementById('cursos-destacados');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /**
   * Carga cursos.
   */
  cargarCursos(): void {
    this.cargandoCursos = true;
    this.cursoService.listarCursos().subscribe({
      next: (data: Curso[]) => {
        if (data && data.length > 0) {
          // Adaptar los cursos del backend a la vista destacada
          this.cursosDestacados = data.slice(0, 4).map((c, index) => {
            const fallback = this.cursosDefault[index % this.cursosDefault.length];
            const rawImg = c.imagenCurso1 || c.imagenCurso2;
            return {
              idCurso: c.idCurso,
              nombreCurso: c.nombreCurso || fallback.nombreCurso,
              categoria: this.obtenerNombreCategoria(c.idCategoria),
              descripcion: c.resumen || c.descripcion || fallback.descripcion,
              nivel: c.nivel || fallback.nivel,
              duracionMin: c.duracionMin || fallback.duracionMin,
              estudiantes: fallback.estudiantes,
              rating: fallback.rating,
              imagen: rawImg ? this.cursoService.obtenerUrlImagen(rawImg) : fallback.imagen
            };
          });
        } else {
          this.cursosDestacados = this.cursosDefault;
        }
        this.cargandoCursos = false;
      },
      error: () => {
        // En caso de que el backend no responda, mostrar los cursos por defecto para no romper el diseño
        this.cursosDestacados = this.cursosDefault;
        this.cargandoCursos = false;
      }
    });
  }

  /**
   * Obtiene nombre categoria.
   * @param idCat parámetro de entrada (id cat).
   * @returns resultado de tipo {@code string}.
   */
  obtenerNombreCategoria(idCat: number): string {
    switch (idCat) {
      case 1: return 'Desarrollo Backend';
      case 2: return 'Desarrollo Frontend';
      case 3: return 'Bases de Datos';
      case 4: return 'DevOps & Cloud';
      default: return 'Tecnología & Software';
    }
  }

  /**
   * Maneja el evento image error.
   * @param event parámetro de entrada (event).
   * @param fallbackSrc parámetro de entrada (fallback src).
   */
  onImageError(event: Event, fallbackSrc: string): void {
    const target = event.target as HTMLImageElement;
    if (target && target.src !== fallbackSrc) {
      target.src = fallbackSrc;
    }
  }
}
