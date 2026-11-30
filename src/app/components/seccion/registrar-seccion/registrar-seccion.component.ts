/**
 * Archivo fuente TypeScript: app/components/seccion/registrar-seccion/registrar-seccion.component.ts
 * Implementa la lógica y tipado del módulo registrar seccion component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { Seccion } from '../../../models/seccion.model';
import { ActivatedRoute, Router } from '@angular/router';
import { SeccionService } from '../../../services/seccion.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocenteHeaderComponent } from '../../docente-header/docente-header.component';

/**
 * Componente Angular responsable de la vista e interacción de Registrar Seccion Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-registrar-seccion',
  imports: [CommonModule, FormsModule, DocenteHeaderComponent],
  templateUrl: './registrar-seccion.component.html',
  styleUrl: './registrar-seccion.component.css'
})
export class RegistrarSeccionComponent implements OnInit {

  idCurso!: number;
  nuevaSeccion: Seccion = {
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
    private seccionService: SeccionService,
    private router: Router
  ) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.idCurso = Number(this.route.snapshot.paramMap.get('id'));
    this.nuevaSeccion.idCurso = this.idCurso;
  }

  /**
   * Registra seccion.
   */
  registrarSeccion() {
    this.seccionService.insertarSeccion(this.nuevaSeccion).subscribe({
      next: (mensaje) => {
        alert(mensaje);
        this.router.navigate(['/seccion/curso', this.idCurso]);
      },
      error: (err) => {
        alert('Error al registrar la seccion.');
      }
    });
  }

  /**
   * Cancela.
   */
  cancelar() {
    this.router.navigate(['/seccion/curso', this.idCurso]);
  }
}
