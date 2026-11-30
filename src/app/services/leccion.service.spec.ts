import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { LeccionService } from './leccion.service';

describe('LeccionService', () => {
  let service: LeccionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(LeccionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
