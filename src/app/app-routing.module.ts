import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { LoginPage } from './auth/login.page';
import { HomePage } from './components/home/home.page';
import { RegisterPage } from './auth/register.page';
import { EstacionamientoUsoFormComponent } from './components/estacionamiento-uso/estacionamiento-uso-form/estacionamiento-uso-form.component';
import { AuthGuard } from './auth/auth.guard';
import { EstacionamientoUsoBusquedaComponent } from './components/estacionamiento-uso/estacionamiento-uso-busqueda/estacionamiento-uso-busqueda.component';
import { UpdatePasswordComponent } from './components/update-password/update-password.component';

const routes: Routes = [
  {
    path: 'login',
    component: LoginPage
  },
  {
    path: 'register',
    component: RegisterPage
  },
  {
    path: "solicitud-cambio-password",
    component: UpdatePasswordComponent,
  },
  {
    path:  "",
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: "home",
        component: HomePage
      },
      {
        path: 'estacionamiento-uso-form/:id',
        component: EstacionamientoUsoFormComponent
      },
      {
        path: 'estacionamiento-uso-busqueda',
        component: EstacionamientoUsoBusquedaComponent
      },
      {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
      },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
