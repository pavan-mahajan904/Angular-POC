import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: '',
    loadComponent: () => import('./components/layout/layout').then(m => m.Layout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'domestic-air-tags',
        children: [
          {
            path: 'create',
            loadComponent: () => import('./components/create-air-tags/create-air-tags').then(m => m.CreateAirTags)
          },
          {
            path: 'view',
            loadComponent: () => import('./components/view-air-tags/view-air-tags').then(m => m.ViewAirTags)
          },
          {
            path: 'summary',
            loadComponent: () => import('./components/despatch-summary/despatch-summary').then(m => m.DespatchSummary)
          }
        ]
      }
    ]
  }
];
