import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';

@Component({
  selector: 'app-placas-list',
  templateUrl: './update-password.component.html',
  styleUrls: ['./update-password.component.scss'],
})
export class UpdatePasswordComponent {
  email: string;
  @ViewChild('datoForm') datoForm: NgForm;

  constructor(private authService: AuthService, private router: Router) {}

  generarSolicitudCambioPassword() {
    this.authService
      .generarSolicitudCambioPassword(this.email)
      .subscribe(() => {
        this.datoForm.reset();
      });
  }

  
  toLogin() {
    this.router.navigate(['/login']);
  }
}
