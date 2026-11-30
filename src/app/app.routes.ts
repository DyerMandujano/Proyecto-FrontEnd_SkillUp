/**
 * Archivo fuente TypeScript: app/app.routes.ts
 * Implementa la lógica y tipado del módulo app routes en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RoleGuard } from './guards/role.guard';

/**
 * Módulo TypeScript (const) que define routes en la aplicación SkillUp.
 * @module SkillUpFrontend
 */
export const routes: Routes = [
  // ==========================================
  // RUTAS PÚBLICAS (Sin autenticación requerida)
  // ==========================================
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'curso/:id',
    loadComponent: () =>
      import('./components/curso-descripcion/curso-descripcion.component').then(
        (m) => m.CursoDescripcionComponent
      )
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/autenticacion/autenticacion.component').then(
        (m) => m.AutenticacionComponent
      )
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./components/autenticacion/autenticacion.component').then(
        (m) => m.AutenticacionComponent
      )
  },

  // ==========================================
  // RUTAS ADMINISTRADOR
  // ==========================================
  {
    path: 'admin',
    redirectTo: 'admin/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./components/admin/admin.component').then((m) => m.AdminComponent),
    canActivate: [RoleGuard],
    data: { roles: ['admin'] }
  },

  // ==========================================
  // RUTAS EXCLUSIVAS DE ESTUDIANTE (o Admin)
  // ==========================================
  {
    path: 'estudiante/dashboard',
    loadComponent: () =>
      import('./components/estudiante/estudiante.component').then(
        (m) => m.EstudianteComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['estudiante'] }
  },
  {
    path: 'visualizar-cursos/:id',
    loadComponent: () =>
      import('./components/estudiante/visualizar-cursos/visualizar-cursos.component').then(
        (m) => m.VisualizarCursosComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['estudiante'], checkOwnership: true }
  },
  {
    path: 'curso/:id/lecciones',
    loadComponent: () =>
      import('./components/curso-detalle/curso-detalle.component').then(
        (m) => m.CursoDetalleComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['estudiante', 'docente'] }
  },
  {
    path: 'evaluacion/seccion/:id',
    loadComponent: () =>
      import('./components/evaluacion-curso/evaluacion-curso.component').then(
        (m) => m.EvaluacionCursoComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['estudiante'] }
  },
  {
    path: 'certificados/estudiante/:id',
    loadComponent: () =>
      import('./components/mis-certificados/mis-certificados.component').then(
        (m) => m.MisCertificadosComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['estudiante'], checkOwnership: true }
  },
  {
    path: 'solicitud-activacion',
    loadComponent: () =>
      import('./components/solicitud-activacion/solicitud-activacion.component').then(
        (m) => m.SolicitudActivacionComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['estudiante'] }
  },
  {
    path: 'mis-solicitudes',
    loadComponent: () =>
      import('./components/estado-solicitud/estado-solicitud.component').then(
        (m) => m.EstadoSolicitudComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['estudiante'] }
  },

  // ==========================================
  // RUTAS EXCLUSIVAS DE DOCENTE (o Admin)
  // ==========================================
  {
    path: 'cursos',
    loadComponent: () =>
      import('./components/curso/curso.component').then((m) => m.CursoComponent),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },
  {
    path: 'docente/:id',
    loadComponent: () =>
      import('./components/docente/docente.component').then(
        (m) => m.DocenteComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'], checkOwnership: true }
  },
  {
    path: 'docente/:id/registrar-curso',
    loadComponent: () =>
      import('./components/curso/registrar-curso/registrar-curso.component').then(
        (m) => m.RegistrarCursoComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'], checkOwnership: true }
  },
  {
    path: 'actualizar-curso/:id',
    loadComponent: () =>
      import('./components/curso/actualizar-curso/actualizar-curso.component').then(
        (m) => m.ActualizarCursoComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },
  {
    path: 'seccion/curso/:id',
    loadComponent: () =>
      import('./components/seccion/seccion.component').then(
        (m) => m.SeccionComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },
  {
    path: 'curso/:id/registrar-seccion',
    loadComponent: () =>
      import('./components/seccion/registrar-seccion/registrar-seccion.component').then(
        (m) => m.RegistrarSeccionComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },
  {
    path: 'actualizar-seccion/:id',
    loadComponent: () =>
      import('./components/seccion/actualizar-seccion/actualizar-seccion.component').then(
        (m) => m.ActualizarSeccionComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },
  {
    path: 'leccion/seccion/:id',
    loadComponent: () =>
      import('./components/leccion/leccion.component').then(
        (m) => m.LeccionComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },
  {
    path: 'seccion/:id/registrar-leccion',
    loadComponent: () =>
      import('./components/leccion/registrar-leccion/registrar-leccion.component').then(
        (m) => m.RegistrarLeccionComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },
  {
    path: 'actualizar-leccion/:id',
    loadComponent: () =>
      import('./components/leccion/actualizar-leccion/actualizar-leccion.component').then(
        (m) => m.ActualizarLeccionComponent
      ),
    canActivate: [RoleGuard],
    data: { roles: ['docente'] }
  },

  // ==========================================
  // WILDCARD (Cualquier ruta inexistente)
  // ==========================================
  {
    path: '**',
    redirectTo: ''
  }
];
