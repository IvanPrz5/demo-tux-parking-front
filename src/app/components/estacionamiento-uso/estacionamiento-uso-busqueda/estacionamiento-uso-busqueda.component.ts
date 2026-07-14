import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline, informationCircle } from 'ionicons/icons';
import { Calle } from 'src/app/class/Calle/Calle';
import { CalleService } from 'src/app/services/calle/calle.service';
import { EstacionamientoUsoService } from 'src/app/services/estacionamiento-uso/estacionamiento-uso.service';
import { Cronometro } from 'src/app/utils/Cronometro';
import { PlacasListComponent } from '../placas-list/placas-list.component';
import { Subscription } from 'rxjs';
import { DateUtils } from 'src/app/utils/DateUtils';

@Component({
  selector: 'app-estacionamiento-uso-busqueda',
  templateUrl: './estacionamiento-uso-busqueda.component.html',
  styleUrls: ['./estacionamiento-uso-busqueda.component.scss'],
  standalone: false,
})
export class EstacionamientoUsoBusquedaComponent implements OnInit, OnDestroy {
  placas: string;
  calle: string;
  desserts: any[] = [];
  callesList: Calle[] = [];
  results: any[] = [];
  tiempoRestante: string = '00:00:00';
  activarBusquedaCalle: boolean = false;
  private cronometroSubscriptions: Subscription[] = [];
  public dateUtils: DateUtils = new DateUtils();
  @ViewChild('datoForm') datoForm: NgForm;

  constructor(
    private estacionamientoUsoService: EstacionamientoUsoService,
    private calleService: CalleService,
    private alertController: AlertController,
    private cronometro: Cronometro,
    private modalCtrl: ModalController
  ) {
    addIcons({ trashOutline, informationCircle });
  }

  ngOnInit(): void {}

  getDataTable() {
    this.limpiarCronometros();

    this.estacionamientoUsoService.busquedaByPlacas(this.placas).subscribe({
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

  getCallesList() {
    this.calleService.findAllByEstatus().subscribe((response: any) => {
      this.callesList = response;
      this.results = [...this.callesList];
    });
  }

  finalizarEstacionamientoUso(id: number) {
    this.estacionamientoUsoService
      .finalizarEstacionamientoUso(id)
      .subscribe(() => {
        this.getDataTable();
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

  async openPlacasModal(item: Calle) {
    const modal = await this.modalCtrl.create({
      component: PlacasListComponent,
      componentProps: { calle: item },
    });
    modal.present();

    await modal.onWillDismiss();
  }

  handleInput(event: Event) {
    const target = event.target as HTMLIonSearchbarElement;
    const query = target.value || '';
    this.results = this.callesList.filter((d) => d.calle.includes(query));
  }

  limpiarCronometros() {
    this.cronometroSubscriptions.forEach((sub) => sub.unsubscribe());
    this.cronometroSubscriptions = [];
  }

  onToggleChange(event: any) {
    const nuevoEstado = event.detail.checked;
    if (nuevoEstado) {
      this.getCallesList();
    }
    // Aquí puedes hacer lo que necesites con el nuevo estado
  }

  convertirATotalSegundos(tiempo: string): number {
    const [hh, mm, ss] = tiempo.split(':').map(Number);
    return hh * 3600 + mm * 60 + ss;
  }

  ngOnDestroy() {
    this.limpiarCronometros();
  }
}
