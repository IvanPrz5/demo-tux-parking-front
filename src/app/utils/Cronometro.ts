import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Cronometro {
  private tiempoRestante$ = new BehaviorSubject<string>('00:00:00');

  constructor() {}

  private convertirFechaAMilisegundos(fechaStr: string): number {
    const fechaTruncada = fechaStr.replace(/(\.\d{3})\d+/, '$1');
    const isoFormat = fechaTruncada.replace(' ', 'T') + 'Z';

    const fecha = new Date(isoFormat);
    fecha.setHours(fecha.getHours() + -6);
    const fechaMs = fecha.getTime();

    if (isNaN(fechaMs)) {
      throw new Error(`Fecha inválida: ${fechaStr}`);
    }
    return fechaMs;
  }

  iniciarCronometro(inicio: string, fin: string): Observable<{ tiempoFormateado: string; progreso: number }> {
    const finMs = this.convertirFechaAMilisegundos(fin);
    const inicioMs = this.convertirFechaAMilisegundos(inicio);
    const duracionTotal = finMs - inicioMs;

    return new Observable((observer) => {
      const intervalo = setInterval(() => {
        const ahoraMs = this.obtenerHoraActualMexico(); // Actualiza la hora actual cada vez
        const diferenciaMs = finMs - ahoraMs;

        if (diferenciaMs < 0) {
          observer.next({ tiempoFormateado: '00:00:00', progreso: 1 });
          observer.complete();
          clearInterval(intervalo);
          return;
        }

        const horas = Math.floor(diferenciaMs / (1000 * 60 * 60));
        const minutos = Math.floor(
          (diferenciaMs % (1000 * 60 * 60)) / (1000 * 60)
        );
        const segundos = Math.floor((diferenciaMs % (1000 * 60)) / 1000);

        const tiempoFormateado = `${this.padNumber(horas)}:${this.padNumber(
          minutos
        )}:${this.padNumber(segundos)}`;

        const progreso = 1 - diferenciaMs / duracionTotal;

        observer.next({ tiempoFormateado, progreso });
      }, 1000); // Actualiza cada segundo
    });
  }

  private padNumber(num: number): string {
    return num.toString().padStart(2, '0');
  }

  obtenerTiempoRestante(): Observable<string> {
    return this.tiempoRestante$.asObservable();
  }

  obtenerHoraActualMexico(): number {
    const fechaUTC = Date.now();
    const diferenciaZonaHoraria =
      (new Date().getTimezoneOffset() + 360) * 60000;
    const fechaMexicoMs = fechaUTC - diferenciaZonaHoraria;
    return fechaMexicoMs;
  }
}
