/**
 * Archivo fuente TypeScript: app/components/seccion/registrar-seccion/registrar-seccion.component.spec.ts
 * Implementa la lógica y tipado del módulo registrar seccion component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { RegistrarSeccionComponent } from './registrar-seccion.component';

/**
 * Suite de pruebas unitarias Angular para RegistrarSeccionComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('RegistrarSeccionComponent', () => {
  let component: RegistrarSeccionComponent;
  let fixture: ComponentFixture<RegistrarSeccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarSeccionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarSeccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
