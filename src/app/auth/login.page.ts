import { Component, OnInit, ViewChild } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  token: string | null = null;
  username: string = '';
  password: string = '';
  isPasswordVisible: boolean = false;
  @ViewChild('datoForm') datoForm: NgForm;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService
      .login({
        email: this.username,
        password: this.password,
      })
      .subscribe((response: any) => {
        this.authService.setToken(response.data.token);
        this.authService.setUsuario(response.data.usuario);
        const role = response.data.usuario.role.find(
          (r: any) => r.descripcion === 'ROLE_TRANSITO'
        );
        if (role) {
          this.router.navigate(['/estacionamiento-uso-busqueda']);
        } else {
          this.router.navigate(['/home']);
        }
        const roleTransito = response.data.usuario.role.find(
          (r: any) => r.descripcion === 'ROLE_TRANSITO'
        );
        if(roleTransito){
          this.authService.setShowBtnQr('ocultar');
        }else{
          this.authService.setShowBtnQr('mostrar');
        }
        this.datoForm.resetForm();
      });
  }

  toRegister() {
    this.router.navigate(['/register']);
  }

  toUpdatePassword() {
    this.router.navigate(['/solicitud-cambio-password']);
  }

  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }
}
