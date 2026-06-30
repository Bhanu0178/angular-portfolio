import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () => import('../app/pages/profile/profile'),
        title:
          'Bhanu Prakash Kusuma | Java Backend Developer | Spring Boot Developer | Hyderabad',
      },
      {
        path: 'about',
        loadComponent: () => import('../app/pages/about/about'),
        title:
          'About Bhanu Prakash Kusuma | Java Backend Developer | Spring Boot',
      },
      {
        path: 'experience',
        loadComponent: () => import('../app/pages/experience/experience'),
        title:
          'Experience | Bhanu Prakash Kusuma | Java Backend Developer',
      },
      {
        path: 'skills',
        loadComponent: () => import('../app/pages/skills/skills'),
        title:
          'Java, Spring Boot & Angular Skills | Bhanu Prakash Kusuma',
      },
      {
        path: 'projects',
        loadComponent: () => import('../app/pages/projects/projects'),
        title:
          'Java Spring Boot Projects | Bhanu Prakash Kusuma',
      },
      {
        path: 'contact',
        loadComponent: () => import('../app/pages/contact/contact'),
        title:
          'Contact Bhanu Prakash Kusuma | Java Backend Developer',
      },
    ],
  },
];