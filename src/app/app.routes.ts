import { Router, Routes } from '@angular/router';
import { Smart } from './smart/smart';
import { App } from './app';
import { Registration } from './registration/registration/registration';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { SMART_ROUTES } from './smart/smart.routes';
import { Login } from './registration/login/login';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

// currentUrl = 'not-found'

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: 'home',
    component: Home,
    resolve: [() => {
      return inject(HttpClient).get('user/data').pipe(map(data => ({ data })))
    }]
  },
  {
    path: 'home/:userId/details',
    component: Home,
  },
  {
    path: 'registration',
    loadComponent: () => import('../app/registration/registration/registration').then(m => m.Registration),
    canDeactivate: [() => {
      // checking if the user finished their registration

      // return inject(MatDialog).open(DialogComponent, { data: 'Are you sure you want to leave?' }).afterClosed();

      // @ts-ignore
      return !!'user is not registered' ? false : true;
    }]
  },
  {
    path: 'login',
    component: Login,
    canActivate: [() => {
      // checking if the user is logged in
      // @ts-ignore
      if (!!'user is not logged in') {
        return true;
      }

      // return ['/home'];
      inject(Router).navigate(['/home']);

      return false;
    }]
  },
  {
    path: 'smart',
    loadChildren: () => import('../app/smart/smart.routes').then(m => m.SMART_ROUTES),
    providers: [],
    canMatch: [() => {
      const condition = false;

      return condition;
    }]
  },
  {
    path: 'smart',
    // assume these are different components
    loadChildren: () => import('../app/smart/smart.routes').then(m => m.SMART_ROUTES),
    canMatch: [() => {
      const condition = true;

      return condition;
    }]
  },
  {
    path: 'not-found',
    component: NotFound
  },
  {
    path: '**',
    redirectTo: 'not-found'
  }
];
