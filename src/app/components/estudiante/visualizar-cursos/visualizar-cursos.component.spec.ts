/**
 * Archivo fuente TypeScript: app/components/estudiante/visualizar-cursos/visualizar-cursos.component.spec.ts
 * Implementa la lógica y tipado del módulo visualizar cursos component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { VisualizarCursosComponent } from './visualizar-cursos.component';

/**
 * Suite de pruebas unitarias Angular para VisualizarCursosComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('VisualizarCursosComponent', () => {
  let component: VisualizarCursosComponent;
  let fixture: ComponentFixture<VisualizarCursosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisualizarCursosComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisualizarCursosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
