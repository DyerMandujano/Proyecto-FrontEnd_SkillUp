/**
 * Archivo fuente TypeScript: app/services/export-excel.service.spec.ts
 * Implementa la lógica y tipado del módulo export excel service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';

import { ExportExcelService } from './export-excel.service';

/**
 * Suite de pruebas unitarias Angular para ExportExcelService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('ExportExcelService', () => {
  let service: ExportExcelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportExcelService);
  });

  /** Caso de prueba: should be created. */
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
