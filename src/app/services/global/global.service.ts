import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  sesionOcupada = new Subject<boolean>();

  constructor(){}

  actualizaSesion(recibe: boolean){
    this.sesionOcupada.next(recibe);
  }
}
