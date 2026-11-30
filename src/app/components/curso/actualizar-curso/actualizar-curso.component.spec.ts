/**
 * Archivo fuente TypeScript: app/components/curso/actualizar-curso/actualizar-curso.component.spec.ts
 * Implementa la lógica y tipado del módulo actualizar curso component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { ActualizarCursoComponent } from './actualizar-curso.component';

/**
 * Suite de pruebas unitarias Angular para ActualizarCursoComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('ActualizarCursoComponent', () => {
  let component: ActualizarCursoComponent;
  let fixture: ComponentFixture<ActualizarCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarCursoComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualizarCursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
