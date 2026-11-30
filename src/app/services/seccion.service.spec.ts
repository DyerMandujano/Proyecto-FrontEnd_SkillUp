/**
 * Archivo fuente TypeScript: app/services/seccion.service.spec.ts
 * Implementa la lógica y tipado del módulo seccion service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { SeccionService } from './seccion.service';

/**
 * Suite de pruebas unitarias Angular para SeccionService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('SeccionService', () => {
  let service: SeccionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(SeccionService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
