import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { catchError, throwError } from 'rxjs';
import { ApiErrorResponse } from '../models/api-error';

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) => {
  const messageService = inject(MessageService);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      const apiError = error.error as ApiErrorResponse | null;
      const detail =
        apiError?.message ||
        error.message ||
        'Não foi possível concluir a operação. Tente novamente.';

      messageService.add({
        severity: 'error',
        summary: 'Erro na requisição',
        detail,
        life: 5000,
      });

      return throwError(() => error);
    }),
  );
};
