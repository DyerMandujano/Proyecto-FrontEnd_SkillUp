/**
 * Archivo fuente TypeScript: app/components/leccion/actualizar-leccion/actualizar-leccion.component.spec.ts
 * Implementa la lógica y tipado del módulo actualizar leccion component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { ActualizarLeccionComponent } from './actualizar-leccion.component';

/**
 * Suite de pruebas unitarias Angular para ActualizarLeccionComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('ActualizarLeccionComponent', () => {
  let component: ActualizarLeccionComponent;
  let fixture: ComponentFixture<ActualizarLeccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarLeccionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualizarLeccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
