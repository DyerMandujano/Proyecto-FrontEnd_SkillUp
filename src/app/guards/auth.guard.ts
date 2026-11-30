/**
 * Archivo fuente TypeScript: app/guards/auth.guard.ts
 * Implementa la lógica y tipado del módulo auth guard en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivate, Router } from '@angular/router';

/**
 * Guardia de rutas Angular para controlar el acceso en Auth Guard.
 * @module SkillUpFrontend
 */
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   */
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {}

  /**
   * Can activate.
   * @returns resultado de tipo {@code boolean}.
   */
  canActivate(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      if (token) return true;
    }
    
    this.router.navigate(['/login']);
    return false;
  }
}