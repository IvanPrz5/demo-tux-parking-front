import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Crud } from 'src/app/utils/Crud';

@Injectable({
  providedIn: 'root',
})
export class CalleService extends Crud {
  constructor(http: HttpClient) {
    super(http, 'Calle');
  }
}
