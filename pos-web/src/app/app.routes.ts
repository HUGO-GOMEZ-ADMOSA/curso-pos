import { Routes } from '@angular/router';
import { CategoryList } from './pages/category-list/category-list';
import { Estadisticas } from './pages/estadisticas/estadisticas';

export const routes: Routes = [
  { path: '', redirectTo: 'estadisticas', pathMatch: 'full' },
  { path: 'estadisticas', component: Estadisticas, title: 'POS - Estadísticas' },
  { path: 'categorias', component: CategoryList, title: 'POS - Categorías' },
];