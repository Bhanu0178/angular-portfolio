import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export default class Skills {
  backendSkills = [
    'JAVA',
    'Spring Boot',
    'Spring Data JPA',
    'Spring Security',
    'Microservices',
    'REST APIs',
    'Hibernate',
    'JWT',
    'Flyway',
    'JUnit 5',
    'Mockito',
    'AWS S3',
  ];

  databaseSkills = ['PostgreSQL', 'MySQL', 'RDBMS', 'SQL'];

  frontendSkills = ['Angular', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap'];

  toolSkills = [
    'Git',
    'GitHub',
    'Docker',
    'Maven',
    'SonarQube',
    'Postman',
    'Swagger',
    'IntelliJ IDEA',
    'VS Code',
  ];

  aiSkills = [
    'ChatGPT',
    'GitHub Copilot',
    'Claude',
    'Prompt Engineer'
  ]

  typeOfSkills = [
    {
      label: 'AI',
      skills: this.aiSkills,
      image: '/artificial-intelligence.png'
    },
    {
      label: 'BACKEND DEVELOPMENT',
      skills: this.backendSkills,
      image: '/server.png'
    },
    {
      label: 'FRONTEND & DESIGN',
      skills: this.frontendSkills,
      image: '/web-design.png' 
    },
    {
      label: 'DATABASE & CACHE',
      skills: this.databaseSkills,
      image: '/data-server.png' 
    },
    {
      label: 'TOOLS & DEVOPS',
      skills: this.toolSkills,
      image: '/tool.png' 
    },
  ];
}
