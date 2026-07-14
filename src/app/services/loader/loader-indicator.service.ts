import { Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class LoadingIndicatorService {
  private loading: HTMLIonLoadingElement | null = null;

  constructor(private loadingController: LoadingController) {}

  async show(bandera: boolean) {
    if (bandera) {
      if (!this.loading) {
        this.loading = await this.loadingController.create({
          spinner: 'crescent',
          backdropDismiss: false,
          cssClass: 'custom-loader',
        });
        await this.loading.present();
      } else {
        console.log('Ya existe un loader activo, no se crea uno nuevo.');
      }
    } else {
      if (this.loading) {
        await this.loading.dismiss();
        this.loading = null;
      } else {
        console.log('No hay loader para desactivar, loading es:');
      }
    }
  }
}
