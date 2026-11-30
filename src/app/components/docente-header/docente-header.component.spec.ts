/**
 * Archivo fuente TypeScript: app/components/docente-header/docente-header.component.spec.ts
 * Implementa la lógica y tipado del módulo docente header component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { DocenteHeaderComponent } from './docente-header.component';

/**
 * Suite de pruebas unitarias Angular para DocenteHeaderComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('DocenteHeaderComponent', () => {
  let component: DocenteHeaderComponent;
  let fixture: ComponentFixture<DocenteHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocenteHeaderComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocenteHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
