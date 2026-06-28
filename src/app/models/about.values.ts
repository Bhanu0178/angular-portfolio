import { CertificationInfo, EducationInfo } from './about.model';

export const EDUCATION_INFO: EducationInfo[] = [
  {
    courseType: "Bachelor's of Technology (B.Tech)",
    course: 'Mechanical Engineering',
    name: 'CMR Technical Campus, Hyderabad',
    cgpa: 7.23,
    duration: '2019 - 2023',
  },
  {
    courseType: 'Intermediate',
    course: 'MPC',
    name: 'Sri Gayatri Junior College, Hyderabad',
    cgpa: 7.73,
    duration: '2017 - 2019',
  },
  {
    courseType: 'SSC',
    course: 'High School',
    name: 'St.Gabril High School, Hyderabad',
    cgpa: 8.0,
    duration: '2017',
  },
];

export const CERTIFICATION_INFO: CertificationInfo[] = [
  {
    name: 'Claude Code In Action',
    issuedBy: 'Anthropic',
    duration: 'Mar 2026',
  },
  {
    name: 'Java Full Stack',
    issuedBy: 'Naresh IT',
    duration: 'Aug 2023 - Jan 2024',
  },
];
