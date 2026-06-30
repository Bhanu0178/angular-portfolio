import { TypeOfSkills } from './skills.model';

export const BACKEND_SKILLS: string[] = [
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

export const DATABASE_SKILLS: string[] = ['PostgreSQL', 'MySQL', 'RDBMS', 'SQL'];

export const FRONTEND_SKILLS: string[] = [
  'Angular',
  'TypeScript',
  'Angular Material UI',
  'Tailwind CSS',
  'HTML5',
  'CSS3',
  'Bootstrap',
];

export const TOOL_SKILLS: string[] = [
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

export const AI_SKILLS: string[] = ['ChatGPT', 'GitHub Copilot', 'Claude', 'Prompt Engineer'];

export const TYPE_OF_SKILLS: TypeOfSkills[] = [
  {
    label: 'AI',
    skills: AI_SKILLS,
    image: '/artificial-intelligence.webp',
  },
  {
    label: 'BACKEND DEVELOPMENT',
    skills: BACKEND_SKILLS,
    image: '/server.webp',
  },
  {
    label: 'FRONTEND & DESIGN',
    skills: FRONTEND_SKILLS,
    image: '/web-design.webp',
  },
  {
    label: 'DATABASE & CACHE',
    skills: DATABASE_SKILLS,
    image: '/data-server.webp',
  },
  {
    label: 'TOOLS & DEVOPS',
    skills: TOOL_SKILLS,
    image: '/tool.webp',
  },
];
