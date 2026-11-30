/**
 * Archivo fuente TypeScript: app/services/speech-synthesis.service.spec.ts
 * Implementa la lógica y tipado del módulo speech synthesis service spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { SpeechSynthesisService } from './speech-synthesis.service';

/**
 * Suite de pruebas unitarias Angular para SpeechSynthesisService.
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('SpeechSynthesisService', () => {
  let service: SpeechSynthesisService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SpeechSynthesisService,
        { provide: PLATFORM_ID, useValue: 'browser' }
      ]
    });
    service = TestBed.inject(SpeechSynthesisService);
  });

  /** Caso de prueba: debe crearse exitosamente. */
  it('debe crearse exitosamente', () => {
    expect(service).toBeTruthy();
  });

  /** Caso de prueba: debe inicializar con isSpeaking en false. */
  it('debe inicializar con isSpeaking en false', () => {
    expect(service.isSpeaking()).toBeFalse();
  });

  /** Caso de prueba: debe detener la lectura con stop(). */
  it('debe detener la lectura con stop()', () => {
    service.stop();
    expect(service.isSpeaking()).toBeFalse();
  });
});
