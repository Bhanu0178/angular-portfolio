import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export default class Profile {

    protected readonly skills = signal([
    'Java',
    'Spring Boot',
    'PostgreSQL',
    'Spring Security',
    'Angular',
    'Docker',
  ]);

  primaryFocus = [
    { title: 'Backend Architecture', desc: 'Spring Boot microservices, secure RESTful APIs, and transactional data integrity.' },
    { title: 'Frontend Systems', desc: 'Responsive user interfaces built with Angular, managed state, and clean component structures.' }
  ];

  skillsSummary = [
    { label: 'Backend', items: 'Java 8/17/21, Spring Boot, Spring Security, Hibernate/JPA, REST APIs' },
    { label: 'Frontend', items: 'Angular, TypeScript, Tailwind CSS, Angular Material' },
    { label: 'Databases', items: 'PostgreSQL, MySQL, SQL' },
    { label: 'Tools', items: 'Git, GitHub, Docker, Postman, Maven' }
  ];

    contactInfo = {
    email: 'kb7097@gmail.com',
    phone: '+91 7097311329',
    location: 'Hyderabad, India',
    linkedin: 'https://linkedin.com/in/your-profile' // Update with your actual link
  };

  protected readonly topSkills = ['JAVA', 'Spring Boot', 'PostgreSQL', 'Microservices', 'AWS', 'Angular'];

  protected readonly whatIDo = [
    {label: 'Backend Development', description: 'Build scalable applications using Java, Spring Boot, Hibernate, and REST APIs.'
    },
    {label: 'Database Design', description: 'Design efficient schemas and optimize queries with MySQL and PostgreSQL.'
    },
    {label: 'Cloud & DevOps', description: 'Deploy applications using AWS, Docker, Maven, and Git workflows.'
    },
    {label: 'Full Stack Development', description: 'Develop responsive interfaces with Angular and integrate them with backend services.'
    },
  ]
}
