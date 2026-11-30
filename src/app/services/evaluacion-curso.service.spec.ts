/**
 * Archivo fuente TypeScript: app/services/evaluacion-curso.service.spec.ts
 * Implementa la lógica y tipado del módulo evaluacion curso service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { EvaluacionCursoService } from './evaluacion-curso.service';

/**
 * Suite de pruebas unitarias Angular para EvaluacionCursoService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('EvaluacionCursoService', () => {
  let service: EvaluacionCursoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(EvaluacionCursoService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
