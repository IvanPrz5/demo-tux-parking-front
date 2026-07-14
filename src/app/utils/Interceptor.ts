import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize, tap, timeout } from 'rxjs/operators';
import { LoadingIndicatorService } from '../services/loader/loader-indicator.service';
import { ToastService } from './Toast';

@Injectable()
export class Interceptor implements HttpInterceptor {
  private countRequest = 0;

  constructor(
    private loaderIndicatorService: LoadingIndicatorService,
    private toastService: ToastService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (!this.countRequest) {
      this.loaderIndicatorService.show(true);
    }
    this.countRequest++;

    request = request.clone({
      setHeaders: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    });

    const token = localStorage.getItem('auth_token');
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
    }

    return next.handle(request).pipe(
      timeout(15000), // 15 segundos para evitar cargas colgadas
      tap((event) => this.handleResponse(request, event)),
      catchError((error) => {
        this.handleError(request, error);
        return throwError(() => error); // forma moderna de RxJS
      }),
      finalize(() => {
        this.countRequest--;
        if (!this.countRequest) {
          setTimeout(() => {
            this.loaderIndicatorService.show(false);
          }, 100); // Pequeño retraso para asegurar ejecución
        }
      })
    );
  }

  private handleResponse(req: HttpRequest<any>, event: any) {
    if (event instanceof HttpResponse) {
      if (event.body?.message != null) {
        this.toastService.showToast({
          header: 'Transacción Exitosa',
          message: event.body.message,
          color: 'success',
        });
      }
      if (event.body?.messageError != null) {
        this.toastService.showToast({
          header: 'Transacción Errónea',
          message: event.body.messageError,
          color: 'danger',
        });
      }
    }
  }

  private handleError(req: HttpRequest<any>, error: any) {
    const mensaje = error?.message || 'Error inesperado';
    this.toastService.showToast({
      header: 'Error',
      message: mensaje,
      color: 'danger',
    });
  }
}
