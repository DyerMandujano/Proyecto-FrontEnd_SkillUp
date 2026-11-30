import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { MisCertificadosComponent } from './mis-certificados.component';

describe('MisCertificadosComponent', () => {
  let component: MisCertificadosComponent;
  let fixture: ComponentFixture<MisCertificadosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisCertificadosComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisCertificadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
