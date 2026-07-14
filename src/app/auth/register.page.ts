import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { Usuario } from '../class/Usuario/Usuario';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage implements OnInit {
  usuario: Usuario;
  confirmPassword: string;
  isPasswordVisible: boolean = false;
  @ViewChild('datoForm') datoForm: NgForm;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.usuario = new Usuario();
    this.usuario.initRol = 'ROLE_CURRENT_EST';
  }

  saveUsuario() {
    console.log(this.usuario)
    this.authService.register(this.usuario)
      .subscribe((response: any) => {
        if(response.message){
          this.router.navigate(['/login'])
        }
      }
    );
  }

  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }
}
