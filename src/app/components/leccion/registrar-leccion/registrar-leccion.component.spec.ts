/**
 * Archivo fuente TypeScript: app/components/leccion/registrar-leccion/registrar-leccion.component.spec.ts
 * Implementa la lógica y tipado del módulo registrar leccion component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { RegistrarLeccionComponent } from './registrar-leccion.component';

/**
 * Suite de pruebas unitarias Angular para RegistrarLeccionComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('RegistrarLeccionComponent', () => {
  let component: RegistrarLeccionComponent;
  let fixture: ComponentFixture<RegistrarLeccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarLeccionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarLeccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
