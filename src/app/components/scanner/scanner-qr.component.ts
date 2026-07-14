import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  Output,
  EventEmitter,
} from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { BrowserMultiFormatReader } from '@zxing/library';
import { AuthService } from 'src/app/auth/auth.service';
import { Usuario } from 'src/app/class/Usuario/Usuario';
import { EstacionamientoUsoService } from 'src/app/services/estacionamiento-uso/estacionamiento-uso.service';

@Component({
  selector: 'app-scanner-qr',
  templateUrl: './scanner-qr.component.html',
  styleUrls: ['./scanner-qr.component.scss'],
  standalone: false,
})
export class ScannerQrComponent implements OnInit, OnDestroy {
  @Output() cancelScanChange = new EventEmitter();
  userData: Usuario;
  scanResult: string | null = null;
  codeReader = new BrowserMultiFormatReader();
  cardExistSolicitud: boolean | null = null;
  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;

  constructor(
    private authService: AuthService,
    private router: Router,
    private estacionamientoUsoService: EstacionamientoUsoService,
    private modalCtrl: ModalController
  ) {}

  ngOnInit() {
    this.userData = this.authService.getUsuario();
    this.getEstacionamientoUsoByUsuario();
  }

  getEstacionamientoUsoByUsuario() {
    this.estacionamientoUsoService
      .findByIdUsuarioAndStatus(this.userData.id)
      .subscribe((response: any) => {
        if (response.data) {
          if (response.data.status == true) {
            this.cardExistSolicitud = true;
          } else {
            this.cardExistSolicitud = false;
          }
        } else {
          this.cardExistSolicitud = false;
          this.startScan();
        }
        console.log(this.cardExistSolicitud);
      });
  }

  async startScan() {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputDevices = devices.filter(
        (device) => device.kind === 'videoinput'
      );

      let backCamera = videoInputDevices.find(
        (device) =>
          device.label.toLowerCase().includes('back') ||
          device.label.toLowerCase().includes('rear') ||
          device.label.toLowerCase().includes('environment')
      );
//172.16.50.196
      if (!backCamera) {
        backCamera = videoInputDevices[0];
        this.scanResult =
          'Si no es la camara trasera presione cancelar e intente otra vez ó muestre el codigo qr a la camara para continuar.';
      }

      if (backCamera) {
        const selectedDeviceId = backCamera.deviceId;
        this.codeReader.decodeFromVideoDevice(
          selectedDeviceId,
          this.videoRef.nativeElement,
          (result: any, error: any) => {
            if (result) {
              this.scanResult = result.getText();
              this.codeReader.reset();
              this.router.navigate([
                '/estacionamiento-uso-form',
                this.scanResult,
              ]);
              this.cancelScan();
            }
            if (error) {
              this.scanResult = 'Por favor, muestre el codigo qr a la camara.';
              console.log('Error al leer el codigo ::::: ' + error);
            }
          }
        );
      } else {
        this.scanResult = 'No se encontro la camara trasera';
      }
    } catch (error) {
      this.scanResult = 'Error al iniciar scanner :: ' + error;
      console.log('Error al iniciar scanner :: ' + error);
    }
  }

  ngOnDestroy() {
    this.codeReader.reset();
  }

  cancelScan() {
    //this.cancelScanChange.emit();
    this.codeReader.reset();
    return this.modalCtrl.dismiss(null, 'cancel');
  }
}
