import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { CertificadoCursoService } from './certificado-curso.service';

describe('CertificadoCursoService', () => {
  let service: CertificadoCursoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CertificadoCursoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
