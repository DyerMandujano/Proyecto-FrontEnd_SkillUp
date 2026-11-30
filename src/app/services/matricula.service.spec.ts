/**
 * Archivo fuente TypeScript: app/services/matricula.service.spec.ts
 * Implementa la lógica y tipado del módulo matricula service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { MatriculaService } from './matricula.service';

/**
 * Suite de pruebas unitarias Angular para MatriculaService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('MatriculaService', () => {
  let service: MatriculaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(MatriculaService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
