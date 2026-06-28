import { ContactInfo, WhatIDo } from './profile.model';

export const TOP_SKILLS: string[] = [
  'JAVA',
  'Spring Boot',
  'PostgreSQL',
  'Microservices',
  'AWS',
  'Angular',
];

export const WHAT_I_DO: WhatIDo[] = [
  {
    label: 'Backend Development',
    description: 'Build scalable applications using Java, Spring Boot, Hibernate, and REST APIs.',
  },
  {
    label: 'Database Design',
    description: 'Design efficient schemas and optimize queries with MySQL and PostgreSQL.',
  },
  {
    label: 'Cloud & DevOps',
    description: 'Deploy applications using AWS, Docker, Maven, and Git workflows.',
  },
  {
    label: 'Full Stack Development',
    description:
      'Develop responsive interfaces with Angular and integrate them with backend services.',
  },
];

export const CONTACT_INFO: ContactInfo = {
  email: 'kb7097@gmail.com',
  phone: '+91 7097311329',
  location: 'Hyderabad, India',
  linkedIn: 'https://linkedin.com/in/your-profile', // Update with your actual link
};
