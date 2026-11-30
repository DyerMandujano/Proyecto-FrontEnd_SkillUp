/**
 * Archivo fuente TypeScript: app/app.config.ts
 * Implementa la lógica y tipado del módulo app config en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';

/**
 * Módulo TypeScript (const) que define app Config en la aplicación SkillUp.
 * @module SkillUpFrontend
 */
export const appConfig: ApplicationConfig = {
  providers: [
     provideZoneChangeDetection({ eventCoalescing: true }),
     provideRouter(routes),
     provideHttpClient(withInterceptors([authInterceptor]))
    ]
};
