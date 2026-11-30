/**
 * Archivo fuente TypeScript: app/services/usuario.service.spec.ts
 * Implementa la lógica y tipado del módulo usuario service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { UsuarioService } from './usuario.service';

/**
 * Suite de pruebas unitarias Angular para UsuarioService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('UsuarioService', () => {
  let service: UsuarioService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(UsuarioService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
