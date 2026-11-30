/**
 * Archivo fuente TypeScript: app/app.config.server.ts
 * Implementa la lógica y tipado del módulo app config server en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { provideServerRouting } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    provideServerRouting(serverRoutes)
  ]
};

/**
 * Módulo TypeScript (const) que define config en la aplicación SkillUp.
 * @module SkillUpFrontend
 */
export const config = mergeApplicationConfig(appConfig, serverConfig);
