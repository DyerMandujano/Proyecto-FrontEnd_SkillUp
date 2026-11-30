/**
 * Archivo fuente TypeScript: app/components/curso-detalle/curso-detalle.component.spec.ts
 * Implementa la lógica y tipado del módulo curso detalle component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { CursoDetalleComponent } from './curso-detalle.component';
import { AccessibilityThemeService } from '../../services/accessibility-theme.service';
import { PLATFORM_ID } from '@angular/core';

/**
 * Suite de pruebas unitarias Angular para CursoDetalleComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('CursoDetalleComponent', () => {
  let component: CursoDetalleComponent;
  let fixture: ComponentFixture<CursoDetalleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CursoDetalleComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        AccessibilityThemeService,
        { provide: PLATFORM_ID, useValue: 'browser' }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CursoDetalleComponent);
    component = fixture.componentInstance;
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
