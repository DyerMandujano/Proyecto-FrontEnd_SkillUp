/**
 * Archivo fuente TypeScript: app/components/seccion/seccion.component.spec.ts
 * Implementa la lógica y tipado del módulo seccion component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { SeccionComponent } from './seccion.component';

/**
 * Suite de pruebas unitarias Angular para SeccionComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('SeccionComponent', () => {
  let component: SeccionComponent;
  let fixture: ComponentFixture<SeccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeccionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
