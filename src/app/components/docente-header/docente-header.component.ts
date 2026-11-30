/**
 * Archivo fuente TypeScript: app/components/docente-header/docente-header.component.ts
 * Implementa la lógica y tipado del módulo docente header component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DocenteSessionService } from '../../services/docente-session.service';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

/**
 * Componente Angular responsable de la vista e interacción de Docente Header Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-docente-header',
  standalone: true,
  imports: [CommonModule, RouterLink, BrandLogoComponent],
  templateUrl: './docente-header.component.html',
  styleUrl: './docente-header.component.css'
})
export class DocenteHeaderComponent implements OnInit {

  /** Estado interno o propiedad para nombre del docente. */
  nombreDelDocente: string = '';

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param docenteSessionService dependencia inyectada (docente session service).
   */
  constructor(private docenteSessionService: DocenteSessionService) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.nombreDelDocente = this.docenteSessionService.getNombreDocente() || '';
  }
}
