import { IonModal } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { close, globe, logOutOutline } from 'ionicons/icons';
import { AuthService } from '../auth/auth.service';
import { Component, ViewChild } from '@angular/core';
import { GlobalService } from '../services/global/global.service';
import { Usuario } from '../class/Usuario/Usuario';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  standalone: false,
})
export class LayoutComponent {
  userData: Usuario;
  scannerDialog: boolean = false;
  showBtn: boolean;
  sesionOcupadaStatus: boolean;
  sesionOcupadaSubscription: Subscription;
  @ViewChild(IonModal) modal: IonModal;

  constructor(
    private authService: AuthService,
    private globalService: GlobalService,
    private router: Router
  ) {
    addIcons({ globe, close, logOutOutline });
    this.sesionOcupadaSubscription = this.globalService.sesionOcupada.subscribe(
      (valor) => {
        this.sesionOcupadaStatus = valor;
      }
    );
  }

  ngOnInit() {
    const usuario = this.authService.getUsuario();
    if (usuario) {
      const role = usuario.role.find(
        (r: any) => r.descripcion === 'ROLE_TRANSITO'
      );
      if (role) {
        this.router.navigate(['/estacionamiento-uso-busqueda']);
      } else {
        this.router.navigate(['/home']);
      }
    }

    const show = this.authService.getShowBtn();
    if (show === 'mostrar') {
      this.showBtn = true;
    } else {
      this.showBtn = false;
    }
  }

  logOut() {
    this.authService.logout();
  }

  closeDialogScan() {
    this.modal.dismiss();
  }
}
