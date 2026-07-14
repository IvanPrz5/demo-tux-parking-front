import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';
import { Calle } from 'src/app/class/Calle/Calle';
import { EstacionamientoUso } from 'src/app/class/EstacionamientoUso/EstacionamientoUso';
import { CalleService } from 'src/app/services/calle/calle.service';
import { EstacionamientoUsoService } from 'src/app/services/estacionamiento-uso/estacionamiento-uso.service';

@Component({
  selector: 'app-estacionamiento-uso-form',
  templateUrl: './estacionamiento-uso-form.component.html',
  styleUrls: ['./estacionamiento-uso-form.component.scss'],
  standalone: false,
})
export class EstacionamientoUsoFormComponent implements OnInit {
  estacionamientoUso: EstacionamientoUso;
  idEncoded: string;
  calle: Calle;
  @ViewChild('datoForm') datoForm: NgForm;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private estacionamientoUsoService: EstacionamientoUsoService,
    private calleService: CalleService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.calle = new Calle();
    this.estacionamientoUso = new EstacionamientoUso();
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.idEncoded = id;
      this.getDataCalleById(Number(id));
    }
  }

  getDataCalleById(id: number){
    this.calleService.findByIdAndEstatus(id)
      .subscribe((response: any) => {
        this.calle = response.data;
      })
  }

  save() {
    this.estacionamientoUso.idCalle = { id: this.idEncoded };
    this.estacionamientoUso.idUsuario = { id:  this.authService.getUsuario().id };
    this.estacionamientoUsoService
      .save(this.estacionamientoUso)
      .subscribe(() => {
        this.estacionamientoUsoService.actualiza(true);
        this.router.navigate(['/home']);
      });
  }
}
