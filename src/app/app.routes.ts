import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'profile',
  },

  {
    path: '',
    loadComponent: () => import('../app/layout/main-layout/main-layout').then((c) => c.MainLayout),
    children: [
      {
        path: 'profile',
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
         path: 'skills',
        loadComponent: () => import('../app/pages/skills/skills').then((c) => c.Skills),
      },
      {
        path: 'projects',
        loadComponent: () => import('../app/pages/projects/projects').then((c) => c.Projects),
      },
      {
        path: 'contact',
        loadComponent: () => import('../app/pages/contact/contact').then((c) => c.Contact),
      }
    ],
  },
];
