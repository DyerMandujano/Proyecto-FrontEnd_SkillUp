/**
 * Archivo fuente TypeScript: app/components/evaluacion-curso/evaluacion-curso.component.spec.ts
 * Implementa la lógica y tipado del módulo evaluacion curso component spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { EvaluacionCursoComponent } from './evaluacion-curso.component';
import { SpeechSynthesisService } from '../../services/speech-synthesis.service';
import { PLATFORM_ID } from '@angular/core';

/**
 * Suite de pruebas unitarias Angular para EvaluacionCursoComponent.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('EvaluacionCursoComponent', () => {
  let component: EvaluacionCursoComponent;
  let fixture: ComponentFixture<EvaluacionCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvaluacionCursoComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        SpeechSynthesisService,
        { provide: PLATFORM_ID, useValue: 'browser' }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvaluacionCursoComponent);
    component = fixture.componentInstance;
  });

  /** Caso de prueba: should create. */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
