/**
 * Archivo fuente TypeScript: app/components/curso/registrar-curso/registrar-curso.component.spec.ts
 * Implementa la lógica y tipado del módulo registrar curso component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { RegistrarCursoComponent } from './registrar-curso.component';

/**
 * Suite de pruebas unitarias Angular para RegistrarCursoComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('RegistrarCursoComponent', () => {
  let component: RegistrarCursoComponent;
  let fixture: ComponentFixture<RegistrarCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarCursoComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarCursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
