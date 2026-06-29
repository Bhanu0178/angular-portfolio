import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'prefix',
    redirectTo: 'profile',
  },

  {
    path: '',
    children: [
      {
        path: 'profile',
        loadComponent: () => import('../app/pages/profile/profile'),
        title: 'Home | Bhanu'
      },
      {
        path: 'about',
        loadComponent: () => import('../app/pages/about/about'),
        title: 'About | Bhanu'
      },
      {
        path: 'experience',
        loadComponent: () => import('../app/pages/experience/experience'),
        title: 'Work | Bhanu'
      },
      {
        path: 'skills',
        loadComponent: () => import('../app/pages/skills/skills'),
        title: 'Skills | Bhanu'
      },
      {
        path: 'projects',
        loadComponent: () => import('../app/pages/projects/projects'),
        title: 'Projects | Bhanu'
      },
      {
        path: 'contact',
        loadComponent: () => import('../app/pages/contact/contact'),
        title: 'Contact | Bhanu'
      },
    ],
  },
];
