/**
 * Archivo fuente TypeScript: app/components/seccion/actualizar-seccion/actualizar-seccion.component.ts
 * Implementa la lógica y tipado del módulo actualizar seccion component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { Seccion } from '../../../models/seccion.model';
import { SeccionService } from '../../../services/seccion.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocenteHeaderComponent } from '../../docente-header/docente-header.component';

/**
 * Componente Angular responsable de la vista e interacción de Actualizar Seccion Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-actualizar-seccion',
  imports: [CommonModule, FormsModule, DocenteHeaderComponent],
  templateUrl: './actualizar-seccion.component.html',
  styleUrl: './actualizar-seccion.component.css'
})
export class ActualizarSeccionComponent implements OnInit {

  idSeccion!: number;
  seccion: Seccion = {
    idSeccion: 0,
    idCurso: 0,
    nombreSeccion: '',
    ordenSeccion: 0,
    estado: 1
  };

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seccionService: SeccionService
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.idSeccion = Number(this.route.snapshot.paramMap.get('id'));

    this.seccionService.obtenerSeccionPorId(this.idSeccion).subscribe({
      next: (data) => {
        this.seccion = data;
      },
      error: (err) => {
        alert('No se pudo cargar la informacion de seccion.');
      }
    });
  }

  /**
   * Actualiza seccion.
   */
  actualizarSeccion(): void {
    this.seccionService.actualizarSeccion(this.idSeccion, this.seccion).subscribe({
      next: (mensaje) => {
        alert(mensaje);
        this.router.navigate(['/seccion/curso', this.seccion.idCurso]);
      },
      error: (err) => {
        alert('Error al actualizar la seccion');
      }
    });
  }

  /**
   * Cancela.
   */
  cancelar(): void {
    this.router.navigate(['/seccion/curso', this.seccion.idCurso]);
  }
}
