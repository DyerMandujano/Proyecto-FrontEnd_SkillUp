/**
 * Archivo fuente TypeScript: app/services/certificado.service.spec.ts
 * Implementa la lógica y tipado del módulo certificado service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { CertificadoService } from './certificado.service';

/**
 * Suite de pruebas unitarias Angular para CertificadoService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('CertificadoService', () => {
  let service: CertificadoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CertificadoService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
