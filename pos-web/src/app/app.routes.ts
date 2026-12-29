import { Routes } from '@angular/router';
import { Estadisticas } from './pages/estadisticas/estadisticas';

export const routes: Routes = [
  { path: '', redirectTo: 'estadisticas', pathMatch: 'full' },
  { path: 'estadisticas', component: Estadisticas, title: 'POS - Estadísticas' },
];