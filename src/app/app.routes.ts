import { loadRemoteModule } from '@angular-architects/native-federation';
import type { Type } from '@angular/core';
import type { Routes } from '@angular/router';
import { FrontIndisponibleComponent } from './features/front-indisponible/front-indisponible.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'monitoring',
    // La page du dashboard est chargée à l'exécution depuis le front monitoring (Native Federation).
    loadComponent: () =>
      loadRemoteModule<{ DashboardPage: Type<unknown> }>('monitoring', './Page')
        .then((m) => m.DashboardPage)
        .catch(() => FrontIndisponibleComponent),
  },
];
