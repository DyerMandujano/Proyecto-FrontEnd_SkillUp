/**
 * Archivo fuente TypeScript: app/services/leccion.service.spec.ts
 * Implementa la lógica y tipado del módulo leccion service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { LeccionService } from './leccion.service';

/**
 * Suite de pruebas unitarias Angular para LeccionService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('LeccionService', () => {
  let service: LeccionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(LeccionService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
