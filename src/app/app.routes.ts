import { Routes } from '@angular/router';
import { ApiTest } from './api-test/api-test';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'api-test',
    pathMatch: 'full'
  },
  {
    path: 'api-test',
    component: ApiTest
  },
  {
    path: '**',
    redirectTo: 'api-test'
  }
];