import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { Crud } from 'src/app/utils/Crud';

@Injectable({
  providedIn: 'root',
})
export class EstacionamientoUsoService extends Crud {
  actualizaRegistros = new Subject<boolean>();

  constructor(http: HttpClient, private router: Router) {
    super(http, 'EstacionamientoUso');
  }

  actualiza(recibe: boolean) {
    this.actualizaRegistros.next(recibe);
  }

  findByIdUsuarioAndStatus(id: number) {
    return this.http.get(this.API_URL + '/findByIdUsuarioAndStatus/' + id);
  }

  finalizarEstacionamientoUso(id: number) {
    return this.http.put(
      this.API_URL + '/finalizarEstacionamientoUso/' + id,
      null
    );
  }

  busquedaByPlacas(placas: string) {
    return this.http.post(this.API_URL + '/busquedaByPlacas', {
      placas: placas,
    });
  }

  busquedaByCalle(calle: string) {
    return this.http.post(this.API_URL + '/busquedaByCalle', { calle: calle });
  }

  busquedaByPlacasAndCalle(placas: string, calle: string) {
    return this.http.post(this.API_URL + '/busquedaByPlacasAndCalle', {
      placas: placas,
      calle: calle,
    });
  }
}
