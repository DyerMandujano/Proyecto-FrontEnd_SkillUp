import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { EvaluacionCursoService } from './evaluacion-curso.service';

describe('EvaluacionCursoService', () => {
  let service: EvaluacionCursoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(EvaluacionCursoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
