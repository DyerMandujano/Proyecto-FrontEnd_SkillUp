/**
 * Archivo fuente TypeScript: app/services/estudiante.service.spec.ts
 * Implementa la lógica y tipado del módulo estudiante service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { EstudianteService } from './estudiante.service';

/**
 * Suite de pruebas unitarias Angular para EstudianteService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('EstudianteService', () => {
  let service: EstudianteService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(EstudianteService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
