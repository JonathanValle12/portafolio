import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { ErrorComponent } from './components/error/error.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: '**', component: ErrorComponent }
];
