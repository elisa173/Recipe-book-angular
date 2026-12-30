import { Routes } from '@angular/router';

import { ApiTest } from './api-test/api-test';

export const routes: Routes = [

  // Main page: display TastyBook recipes
  {
    path: '',
    redirectTo: 'api-test',
    pathMatch: 'full'
  },

  // TastyBook recipe page
  {
    path: 'api-test',
    component: ApiTest
  },

  // Redirect unknown addresses to the recipe page
  {
    path: '**',
    redirectTo: 'api-test'
  }

];