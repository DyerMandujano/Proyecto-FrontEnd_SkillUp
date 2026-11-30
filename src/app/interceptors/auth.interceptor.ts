import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();
  const apiUrl = environment.apiUrl.replace(/\/+$/, '');
  const backendBaseUrl = apiUrl.replace(/\/api$/, '');

  const targetsBackend =
    req.url.startsWith(apiUrl) ||
    req.url.startsWith(`${backendBaseUrl}/`) ||
    req.url.startsWith('/api/');

  const authReq =
    token && targetsBackend
      ? req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        })
      : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (
        error.status === 401 &&
        token &&
        targetsBackend &&
        !req.url.includes('/api/auth/login') &&
        !req.url.includes('/api/auth/registrar')
      ) {
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
