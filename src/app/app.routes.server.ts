/**
 * Archivo fuente TypeScript: app/app.routes.server.ts
 * Implementa la lógica y tipado del módulo app routes server en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Módulo TypeScript (const) que define server Routes en la aplicación SkillUp.
 * @module SkillUpFrontend
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];