import { Routes } from '@angular/router';
import { Smart } from './smart';

export const SMART_ROUTES: Routes = [
  {
    path: '',
    component: Smart,
  },
  {
    path: ':productId',
    component: Smart
  },
  {
    path: '**',
    redirectTo: ''
  }
];
