import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'profile',
  },

  {
    path: '',
    children: [
      {
        path: 'profile',
        loadComponent: () => import('../app/pages/profile/profile'),
      },
      {
        path: 'about',
        loadComponent: () => import('../app/pages/about/about'),
      },
      {
        path: 'experience',
        loadComponent: () => import('../app/pages/experience/experience'),
      },
      {
        path: 'skills',
        loadComponent: () => import('../app/pages/skills/skills'),
      },
      {
        path: 'projects',
        loadComponent: () => import('../app/pages/projects/projects'),
      },
      {
        path: 'contact',
        loadComponent: () => import('../app/pages/contact/contact'),
      },
    ],
  },
];
