import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () => import('../app/pages/profile/profile'),
        title: 'Home | Bhanu Prakash Kusuma',
      },
      {
        path: 'about',
        loadComponent: () => import('../app/pages/about/about'),
        title: 'About | Bhanu Prakash Kusuma',
      },
      {
        path: 'experience',
        loadComponent: () => import('../app/pages/experience/experience'),
        title: 'Work | Bhanu Prakash Kusuma',
      },
      {
        path: 'skills',
        loadComponent: () => import('../app/pages/skills/skills'),
        title: 'Skills | Bhanu Prakash Kusuma',
      },
      {
        path: 'projects',
        loadComponent: () => import('../app/pages/projects/projects'),
        title: 'Projects | Bhanu Prakash Kusuma',
      },
      {
        path: 'contact',
        loadComponent: () => import('../app/pages/contact/contact'),
        title: 'Contact | Bhanu Prakash Kusuma',
      },
    ],
  },
];
