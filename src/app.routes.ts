import { Routes } from '@angular/router';
import { Comp1 } from './app/comp1/comp1';

export const routes: Routes = [
  {
    path: 'a',
    loadComponent: () => import('./app/comp1/comp1').then((c) => Comp1),
    outlet: 'selector1',
  },
  {
    path: 'comp2',
    loadComponent: () => import('./app/comp2/comp2').then((c) => c.Comp2),
    outlet: 'selector2',
  },
];
