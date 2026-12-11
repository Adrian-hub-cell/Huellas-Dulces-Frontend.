
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const isPublicAuthRequest =
    request.url.includes('/api/v1/auth/login') ||
    request.url.includes('/api/v1/auth/register');

  if (isPublicAuthRequest) {
    return next(request);
  }

  const token = inject(AuthService).token();

  if (token && request.url.includes('/api/')) {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request);
};
