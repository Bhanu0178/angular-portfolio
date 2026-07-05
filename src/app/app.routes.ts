import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () => import('../app/pages/profile/profile'),
        title:
          'Bhanu Prakash Kusuma | Software Developer | Spring Boot Developer | Hyderabad',
      },
      {
        path: 'about',
        loadComponent: () => import('../app/pages/about/about'),
        title:
          'About | Bhanu Prakash Kusuma | Software Developer | Hyderabad',
      },
      {
        path: 'experience',
        loadComponent: () => import('../app/pages/experience/experience'),
        title:
          'Experience | Bhanu Prakash Kusuma | Software Developer | Hyderabad',
      },
      {
        path: 'skills',
        loadComponent: () => import('../app/pages/skills/skills'),
        title:
          'Skills | Bhanu Prakash Kusuma | Software Developer | Hyderabad',
      },
      {
        path: 'projects',
        loadComponent: () => import('../app/pages/projects/projects'),
        title:
          'Projects | Bhanu Prakash Kusuma | Software Developer | Hyderabad',
      },
      {
        path: 'contact',
        loadComponent: () => import('../app/pages/contact/contact'),
        title:
          'Contact | Bhanu Prakash Kusuma | Software Developer | Hyderabad',
      },
    ],
  },
];