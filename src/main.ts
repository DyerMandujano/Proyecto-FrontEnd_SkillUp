/**
 * Archivo fuente TypeScript: main.ts
 * Implementa la lógica y tipado del módulo main en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
