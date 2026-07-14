import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { Calle } from 'src/app/class/Calle/Calle';
import { EstacionamientoUsoService } from 'src/app/services/estacionamiento-uso/estacionamiento-uso.service';
import { Cronometro } from 'src/app/utils/Cronometro';
import { DateUtils } from 'src/app/utils/DateUtils';

@Component({
  selector: 'app-placas-list',
  templateUrl: './placas-list.component.html',
  styleUrls: ['./placas-list.component.scss'],
})
export class PlacasListComponent implements OnInit {
  placas: string;
  desserts: any[] = [];
  tiempoRestante: string = '00:00:00';
  private cronometroSubscriptions: Subscription[] = [];
  public dateUtils: DateUtils = new DateUtils();
  @Input() calle: Calle;
  @ViewChild('datoForm') datoForm: NgForm;

  constructor(
    private modalCtrl: ModalController,
    private estacionamientoUsoService: EstacionamientoUsoService,
    private cronometro: Cronometro,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.getPlacasList();
  }

  getPlacasList() {
    this.limpiarCronometros();
    if (this.calle) {
      this.estacionamientoUsoService
        .busquedaByCalle(this.calle.calle)
        .subscribe({
          next: (response: any) => {
            if (response.data != null) {
              this.desserts = response.data;
              this.desserts.forEach((dessert, index) => {
                if (dessert.status == true) {
                  const sub = this.cronometro
                    .iniciarCronometro(dessert.fechaInicio, dessert.fechaFin)
                    .subscribe({
                      next: ({ tiempoFormateado, progreso }) => {
                        this.desserts[index].tiempoRestante = tiempoFormateado;
                        this.desserts[index].tiempoRestanteSegundos =
                          this.convertirATotalSegundos(tiempoFormateado);
                      },
                      complete: () => {
                        console.log(
                          `¡Tiempo agotado para la placa: ${dessert.placa}!`
                        );
                      },
                    });
                  this.cronometroSubscriptions.push(sub);
                }
              });
            } else {
              this.desserts = [];
            }
          },
          error: (err) => {
            this.desserts = [];
          },
        });
    }
  }

  busquedaPorPlaca() {
    this.limpiarCronometros();

    this.estacionamientoUsoService
      .busquedaByPlacasAndCalle(this.placas, this.calle.calle)
      .subscribe({
        next: (response: any) => {
          if (response.data != null) {
            this.desserts = response.data;
            this.desserts.forEach((dessert, index) => {
              if (dessert.status == true) {
                const sub = this.cronometro
                  .iniciarCronometro(dessert.fechaInicio, dessert.fechaFin)
                  .subscribe({
                    next: ({ tiempoFormateado, progreso }) => {
                      this.desserts[index].tiempoRestante = tiempoFormateado;
                    },
                    complete: () => {
                      console.log(
                        `¡Tiempo agotado para la placa: ${dessert.placa}!`
                      );
                    },
                  });
                this.cronometroSubscriptions.push(sub);
              }
            });
          } else {
            this.desserts = [];
          }
        },
        error: (err) => {
          this.desserts = [];
        },
      });
  }

  async confirmDialogFinalizar(id: number) {
    const alert = await this.alertController.create({
      header: 'Confirmar',
      message: '¿Estás seguro en finalizar la sesión?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'cancel-button',
        },
        {
          text: 'Aceptar',
          role: 'confirm',
          cssClass: 'accept-button',
          handler: () => {
            this.finalizarEstacionamientoUso(id);
          },
        },
      ],
    });
    await alert.present();
  }

  finalizarEstacionamientoUso(id: number) {
    this.estacionamientoUsoService
      .finalizarEstacionamientoUso(id)
      .subscribe(() => {
        this.getPlacasList();
      });
  }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  limpiarCronometros() {
    this.cronometroSubscriptions.forEach((sub) => sub.unsubscribe());
    this.cronometroSubscriptions = [];
  }

  convertirATotalSegundos(tiempo: string): number {
    const [hh, mm, ss] = tiempo.split(':').map(Number);
    return hh * 3600 + mm * 60 + ss;
  }

  ngOnDestroy() {
    this.limpiarCronometros();
  }
}
