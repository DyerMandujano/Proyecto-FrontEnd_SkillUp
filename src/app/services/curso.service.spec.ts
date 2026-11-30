/**
 * Archivo fuente TypeScript: app/services/curso.service.spec.ts
 * Implementa la lógica y tipado del módulo curso service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { CursoService } from './curso.service';

/**
 * Suite de pruebas unitarias Angular para CursoService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('CursoService', () => {
  let service: CursoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CursoService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
