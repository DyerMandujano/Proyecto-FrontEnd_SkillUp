/**
 * Archivo fuente TypeScript: app/guards/admin.guard.ts
 * Implementa la lógica y tipado del módulo admin guard en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivate, Router } from '@angular/router';

/**
 * Guardia de rutas Angular para controlar el acceso en Admin Guard.
 * @module SkillUpFrontend
 */
@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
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
      const currentUserStr = localStorage.getItem('currentUser');
      if (currentUserStr) {
        try {
          const user = JSON.parse(currentUserStr);
          if (user && user.rol && user.rol.toLowerCase().trim() === 'admin') {
            return true;
          }
        } catch (e) {
          // Error parseando JSON
        }
      }
    }

    this.router.navigate(['/login']);
    return false;
  }
}
