import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AlertController, IonModal, ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { EstacionamientoUso } from 'src/app/class/EstacionamientoUso/EstacionamientoUso';
import { Usuario } from 'src/app/class/Usuario/Usuario';
import { EstacionamientoUsoService } from 'src/app/services/estacionamiento-uso/estacionamiento-uso.service';
import { GlobalService } from 'src/app/services/global/global.service';
import { Cronometro } from 'src/app/utils/Cronometro';
import { DateUtils } from 'src/app/utils/DateUtils';
import { ScannerQrComponent } from '../scanner/scanner-qr.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, OnDestroy {
  userData: Usuario;
  dateInfo: string;
  timeInfo: string;
  tiempoRestante: string = '00:00:00';
  progreso: any;
  estaciomamientoUsoData: EstacionamientoUso;
  dateUtils: DateUtils = new DateUtils();
  subscription: Subscription;
  cronometroSubscription: Subscription;
  showLoader: boolean = false;

  @ViewChild(IonModal) modal: IonModal;

  constructor(
    private authService: AuthService,
    private estacionamientoUsoService: EstacionamientoUsoService,
    private cronometro: Cronometro,
    private alertController: AlertController,
    private globalService: GlobalService,
    private modalCtrl: ModalController
  ) {
    this.subscription =
      this.estacionamientoUsoService.actualizaRegistros.subscribe((valor) => {
        if (valor) {
          console.log('entarndo');
          this.getEstacionamientoUsoByUsuario();
        }
      });
  }

  //"start": "ng serve --host 0.0.0.0 --port 4200 --allowed-hosts all",

  ngOnInit() {
    this.showLoader = true;

    this.userData = this.authService.getUsuario();
    this.estaciomamientoUsoData = new EstacionamientoUso();
    this.getEstacionamientoUsoByUsuario();
  }

  getEstacionamientoUsoByUsuario() {
    if (this.cronometroSubscription) {
      this.cronometroSubscription.unsubscribe();
    }
    this.estacionamientoUsoService
      .findByIdUsuarioAndStatus(this.userData.id)
      .subscribe((response: any) => {
        if (response.data) {
          this.globalService.actualizaSesion(true);
          if (response.data.status == true) {
            this.estaciomamientoUsoData = response.data;
            const aux = this.dateUtils.formatDateDiaNumberTime(
              this.estaciomamientoUsoData.fechaInicio
            );
            this.dateInfo = aux[0];
            this.timeInfo = aux[1];
            this.cronometroSubscription = this.cronometro
              .iniciarCronometro(
                this.estaciomamientoUsoData.fechaInicio,
                this.estaciomamientoUsoData.fechaFin
              )
              .subscribe({
                next: ({ tiempoFormateado, progreso }) => {
                  this.tiempoRestante = tiempoFormateado;
                  this.progreso = progreso;
                },
                complete: () => {
                  console.log('¡Tiempo agotado!');
                },
              });
          }
        } else {
          this.estaciomamientoUsoData = new EstacionamientoUso();
          this.globalService.actualizaSesion(false);
        }
        setTimeout(() => {
          this.showLoader = false;
        }, 2000);
      });
  }

  finalizarEstacionamientoUso() {
    this.estacionamientoUsoService
      .finalizarEstacionamientoUso(this.estaciomamientoUsoData.id)
      .subscribe(() => {
        this.getEstacionamientoUsoByUsuario();
      });
  }

  async confirmDialogFinalizar() {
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
            this.finalizarEstacionamientoUso();
          },
        },
      ],
    });
    await alert.present();
  }

  /* 
  funcion que se ejecutaba en el emit
  closeDialogScan() {
    this.modal.dismiss();
  }
 */

  async openModalScan() {
    const modal = await this.modalCtrl.create({
      component: ScannerQrComponent,
    });
    modal.present();
    await modal.onWillDismiss();
  }

  ngOnDestroy(): void {
    if (this.cronometroSubscription) {
      this.cronometroSubscription.unsubscribe();
    }
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
