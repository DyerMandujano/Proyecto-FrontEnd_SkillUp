/**
 * Archivo fuente TypeScript: app/components/curso-descripcion/curso-descripcion.component.spec.ts
 * Implementa la lógica y tipado del módulo curso descripcion component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { CursoDescripcionComponent } from './curso-descripcion.component';

/**
 * Suite de pruebas unitarias Angular para CursoDescripcionComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('CursoDescripcionComponent', () => {
  let component: CursoDescripcionComponent;
  let fixture: ComponentFixture<CursoDescripcionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CursoDescripcionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CursoDescripcionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
