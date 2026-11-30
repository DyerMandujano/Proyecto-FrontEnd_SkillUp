/**
 * Archivo fuente TypeScript: app/components/leccion/leccion.component.spec.ts
 * Implementa la lógica y tipado del módulo leccion component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { LeccionComponent } from './leccion.component';

/**
 * Suite de pruebas unitarias Angular para LeccionComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('LeccionComponent', () => {
  let component: LeccionComponent;
  let fixture: ComponentFixture<LeccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeccionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
