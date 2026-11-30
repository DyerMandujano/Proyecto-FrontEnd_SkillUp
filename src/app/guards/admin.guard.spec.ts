/**
 * Archivo fuente TypeScript: app/guards/admin.guard.spec.ts
 * Implementa la lógica y tipado del módulo admin guard spec en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AdminGuard } from './admin.guard';
import { PLATFORM_ID } from '@angular/core';

/**
 * Suite de pruebas unitarias Angular para AdminGuard (Pruebas Unitarias de Seguridad).
 * Verifica renderizado, flujos de usuario e integración con mocks HTTP.
 */
describe('AdminGuard (Pruebas Unitarias de Seguridad)', () => {
  let guard: AdminGuard;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        AdminGuard,
        { provide: Router, useValue: routerSpy },
        { provide: PLATFORM_ID, useValue: 'browser' }
      ]
    });

    guard = TestBed.inject(AdminGuard);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  /** Caso de prueba: CP-SEC-01: Debe permitir el acceso si el usuario tiene rol . */
  it('CP-SEC-01: Debe permitir el acceso si el usuario tiene rol "admin"', () => {
    localStorage.setItem('currentUser', JSON.stringify({
      username: 'admin',
      rol: 'admin'
    }));

    const puedeActivar = guard.canActivate();
    expect(puedeActivar).toBeTrue();
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  /** Caso de prueba: CP-SEC-02: Debe bloquear el acceso y redirigir a /login si el usuario es . */
  it('CP-SEC-02: Debe bloquear el acceso y redirigir a /login si el usuario es "estudiante"', () => {
    localStorage.setItem('currentUser', JSON.stringify({
      username: 'estudiante1',
      rol: 'estudiante'
    }));

    const puedeActivar = guard.canActivate();
    expect(puedeActivar).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });

  /** Caso de prueba: CP-SEC-03: Debe bloquear el acceso y redirigir a /login si no hay usuario en sesión. */
  it('CP-SEC-03: Debe bloquear el acceso y redirigir a /login si no hay usuario en sesión', () => {
    const puedeActivar = guard.canActivate();
    expect(puedeActivar).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });
});
