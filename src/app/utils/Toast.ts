import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  constructor(private toastController: ToastController) {}

  async showToast(data: objectToast) {
    const toast = await this.toastController.create({
      header: data.header,
      message: data.message,
      color: data.color,
      duration: 2200,
      position: 'bottom',
    });
    toast.present();
  }
}

interface objectToast {
  header: string;
  message: string;
  color: string;
}
