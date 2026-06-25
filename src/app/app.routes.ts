import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'profile',
  },
  {
    path: 'profile',
    loadComponent: () => import('../app/layout/main-layout/main-layout').then((c) => c.MainLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('../app/pages/profile/profile').then((c) => c.Profile),
      },
      {
        path: 'about',
        loadComponent: () => import('../app/pages/about/about').then((c) => c.About),
      },
      {
        path: 'experience',
        loadComponent: () => import('../app/pages/experience/experience').then((c) => c.Experience),
      },
      {
        path: 'projects',
        loadComponent: () => import('../app/pages/projects/projects').then((c) => c.Projects),
      },
      {
        path: 'contact',
        loadComponent: () => import('../app/pages/contact/contact').then((c) => c.Contact),
      },
    ],
  },
];
