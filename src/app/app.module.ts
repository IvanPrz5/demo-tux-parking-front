import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { LayoutComponent } from './layout/layout.component';
import { LoginPage } from './auth/login.page';
import { HomePage } from './components/home/home.page';
import { RegisterPage } from './auth/register.page';
import { ScannerQrComponent } from './components/scanner/scanner-qr.component';
import { EstacionamientoUsoFormComponent } from './components/estacionamiento-uso/estacionamiento-uso-form/estacionamiento-uso-form.component';
import { Interceptor } from './utils/Interceptor';
import { FormsModule } from '@angular/forms';
import { EstacionamientoUsoBusquedaComponent } from './components/estacionamiento-uso/estacionamiento-uso-busqueda/estacionamiento-uso-busqueda.component';
import { PlacasListComponent } from './components/estacionamiento-uso/placas-list/placas-list.component';
import { UpdatePasswordComponent } from './components/update-password/update-password.component';

@NgModule({
  declarations: [
    AppComponent, 
    LayoutComponent, 
    LoginPage,
    HomePage,
    RegisterPage,
    ScannerQrComponent,
    EstacionamientoUsoFormComponent,
    EstacionamientoUsoBusquedaComponent,
    PlacasListComponent,
    UpdatePasswordComponent
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: Interceptor, multi: true }
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
