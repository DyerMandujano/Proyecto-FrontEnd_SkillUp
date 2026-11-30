/**
 * Archivo fuente TypeScript: app/components/leccion/registrar-leccion/registrar-leccion.component.ts
 * Implementa la lógica y tipado del módulo registrar leccion component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { Leccion } from '../../../models/leccion.model';
import { ActivatedRoute, Router } from '@angular/router';
import { LeccionService } from '../../../services/leccion.service';
import { CommonModule, Location } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { DocenteHeaderComponent } from '../../docente-header/docente-header.component';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/**
 * Componente Angular responsable de la vista e interacción de Registrar Leccion Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-registrar-leccion',
  standalone: true,
  imports: [CommonModule, FormsModule, DocenteHeaderComponent],
  templateUrl: './registrar-leccion.component.html',
  styleUrl: './registrar-leccion.component.css'
})
export class RegistrarLeccionComponent implements OnInit {

  idSeccion!: number;
  /** Estado interno o propiedad para video url segura. */
  videoUrlSegura: SafeResourceUrl | null = null;

  nuevaLeccion: Leccion = {
    idLeccion: 0,
    idSeccion: 0,
    nombreLeccion: '',
    duracion: 0,
    ordenLeccion: 0,
    estado: 1,
    urlVideo: '',
    materiales: []
  }

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private route: ActivatedRoute,
    private leccionService: LeccionService,
    private router: Router,
    private sanitizer: DomSanitizer,
    private location: Location 
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.idSeccion = Number(this.route.snapshot.paramMap.get('id'));
    this.nuevaLeccion.idSeccion = this.idSeccion;
  }

  /**
   * Agregar material.
   */
  agregarMaterial() {
    this.nuevaLeccion.materiales.push({ urlMaterial: '', nombreArchivo: '' });
  }

  /**
   * Quitar material.
   * @param index parámetro de entrada (index).
   */
  quitarMaterial(index: number) {
    this.nuevaLeccion.materiales.splice(index, 1);
  }

  /**
   * Maneja el evento file selected.
   * @param event parámetro de entrada (event).
   * @param index parámetro de entrada (index).
   */
  onFileSelected(event: any, index: number) {
    const file: File = event.target.files[0];
    if (file) {
      this.nuevaLeccion.materiales[index].archivoFisico = file;
      
      if (!this.nuevaLeccion.materiales[index].nombreArchivo) {
        this.nuevaLeccion.materiales[index].nombreArchivo = file.name;
      }
    }
  }

  /**
   * Registra seccion.
   */
  registrarSeccion() {
    this.leccionService.insertarLeccion(this.nuevaLeccion, this.archivoSubtitulos).subscribe({
      next: (mensaje) => {
        alert('Leccion creada correctamente');
        const idSeccionGuardado = localStorage.getItem('idSeccionActual') || this.idSeccion;
        this.router.navigate([`/leccion/seccion/${idSeccionGuardado}`]);
      },
      error: (err) => {
        alert('Error al registrar la leccion.');
      }
    });
  }

  /**
   * Cancela.
   */
  cancelar() {
    this.location.back();
  }

  /**
   * Actualiza vista previa video.
   */
  actualizarVistaPreviaVideo() {
    if (!this.nuevaLeccion.urlVideo) {
      this.videoUrlSegura = null;
      return;
    }

    const videoId = this.extraerVideoId(this.nuevaLeccion.urlVideo);
    
    if (videoId) {
      const urlEmbed = `https://www.youtube.com/embed/${videoId}`;
      this.videoUrlSegura = this.sanitizer.bypassSecurityTrustResourceUrl(urlEmbed);
    } else {
      this.videoUrlSegura = null; 
    }
  }

  /**
   * Extraer video id.
   * @param url parámetro de entrada (url).
   * @returns resultado de tipo {@code string | null}.
   */
  extraerVideoId(url: string): string | null {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }

  /** Estado interno o propiedad para archivo subtitulos. */
  archivoSubtitulos?: File;

  /**
   * Maneja el evento subtitulos selected.
   * @param event parámetro de entrada (event).
   */
  onSubtitulosSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.archivoSubtitulos = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (text && (!this.nuevaLeccion.transcripcionTexto || this.nuevaLeccion.transcripcionTexto.trim().length === 0)) {
          this.nuevaLeccion.transcripcionTexto = text;
        }
      };
      reader.readAsText(file);
    }
  }

  /**
   * Autogenerar marcas de tiempo.
   */
  autogenerarMarcasDeTiempo() {
    const titulo = this.nuevaLeccion.nombreLeccion || 'Lección';
    const duracion = this.nuevaLeccion.duracion && this.nuevaLeccion.duracion > 0 ? this.nuevaLeccion.duracion : 8;
    const duracionSegundos = duracion * 60;

    const milestones = [
      { pct: 0, text: `Bienvenida e introducción: ${titulo}` },
      { pct: 0.1, text: 'Objetivos de aprendizaje y conceptos fundamentales de la sesión' },
      { pct: 0.25, text: 'Demostración práctica: configuración del entorno y herramientas' },
      { pct: 0.5, text: 'Desarrollo guiado: análisis detallado y ejecución de casos' },
      { pct: 0.75, text: 'Puntos críticos de validación y control de calidad' },
      { pct: 0.9, text: 'Resumen ejecutivo, buenas prácticas y preparación para la autoevaluación' }
    ];

    const lines = milestones.map(m => {
      const sec = Math.floor(m.pct * duracionSegundos);
      const mins = Math.floor(sec / 60);
      const remSec = sec % 60;
      const fmt = (mins < 10 ? '0' : '') + mins + ':' + (remSec < 10 ? '0' : '') + remSec;
      return `[${fmt}] ${m.text}`;
    });

    this.nuevaLeccion.transcripcionTexto = lines.join('\n');
  }

}
