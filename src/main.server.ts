/**
 * Archivo fuente TypeScript: main.server.ts
 * Implementa la lógica y tipado del módulo main server en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(AppComponent, config, context);

export default bootstrap;
