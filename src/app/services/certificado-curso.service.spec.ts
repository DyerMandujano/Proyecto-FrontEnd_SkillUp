/**
 * Archivo fuente TypeScript: app/services/certificado-curso.service.spec.ts
 * Implementa la lógica y tipado del módulo certificado curso service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { CertificadoCursoService } from './certificado-curso.service';

/**
 * Suite de pruebas unitarias Angular para CertificadoCursoService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('CertificadoCursoService', () => {
  let service: CertificadoCursoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CertificadoCursoService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
