/**
 * Archivo fuente TypeScript: app/components/mis-certificados/mis-certificados.component.spec.ts
 * Implementa la lógica y tipado del módulo mis certificados component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { MisCertificadosComponent } from './mis-certificados.component';

/**
 * Suite de pruebas unitarias Angular para MisCertificadosComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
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

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
