import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Crud } from '../utils/Crud';
import { Usuario } from '../class/Usuario/Usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends Crud {
  private token: string | null = null;
  private usuario: Usuario | null = null;
  private roleEstatus: boolean | null = null;
  private stateBtnQr: string | null = null;

  constructor(http: HttpClient, private router: Router) {
    super(http, 'Auth');
  }

  login(params: Object) {
    return this.http.post(this.API_URL + '/login', params);
  }

  register(usuario: Usuario){
    return this.http.post(this.API_URL + '/register', usuario);
  }

  generarSolicitudCambioPassword(email: string) {
    return this.http.post(this.API_URL + "/generarSolicitudCambioPassword", {
      email: email,
    });
  }

  setToken(token: string): void {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    return this.token || localStorage.getItem('auth_token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  setUsuario(usuario: Usuario) {
    this.usuario = usuario;
    localStorage.setItem('user_data', JSON.stringify(usuario));
  }

  getUsuario() {
    const user = localStorage.getItem('user_data');
    if(user){
      return this.usuario || JSON.parse(user);
    }
  }
  
  setShowBtnQr(state: string) {
    this.stateBtnQr = state;
    localStorage.setItem('state_btn_qr', state);
  }

  getShowBtn(){
    return this.roleEstatus || localStorage.getItem('state_btn_qr');
  }

  logout(): void {
    this.token = null;
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
