/**
 * Archivo fuente TypeScript: app/components/curso/curso.component.ts
 * Implementa la lógica y tipado del módulo curso component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursoService } from '../../services/curso.service';
import { DocenteC } from '../../models/docenteC.model';
import { Router } from '@angular/router';

/**
 * Componente Angular responsable de la vista e interacción de Curso Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-curso',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './curso.component.html',
  styleUrls: ['./curso.component.css']
})
export class CursoComponent implements OnInit {
  /** Estado interno o propiedad para docentes c. */
  docentesC: DocenteC[] = [];

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param cursoService dependencia inyectada (curso service).
   * @param router dependencia inyectada (router).
   */
  constructor(private cursoService: CursoService, private router: Router) {}

  /**
   * Ciclo de vida Angular: on init.
   */
  ngOnInit(): void {
    this.cursoService.listarDocentes().subscribe(data => {
      this.docentesC = data;
    });
  }

  /**
   * Ingresar docente.
   * @param idDocente parámetro de entrada (id docente).
   */
  ingresarDocente(idDocente: number): void {
    this.router.navigate(['/docente', idDocente]);
  }
}
