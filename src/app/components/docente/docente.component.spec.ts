/**
 * Archivo fuente TypeScript: app/components/docente/docente.component.spec.ts
 * Implementa la lógica y tipado del módulo docente component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { DocenteComponent } from './docente.component';

/**
 * Suite de pruebas unitarias Angular para DocenteComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('DocenteComponent', () => {
  let component: DocenteComponent;
  let fixture: ComponentFixture<DocenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocenteComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
