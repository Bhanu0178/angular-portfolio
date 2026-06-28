import { Component, signal } from '@angular/core';
import { AI_SKILLS, BACKEND_SKILLS, DATABASE_SKILLS, FRONTEND_SKILLS, TOOL_SKILLS, TYPE_OF_SKILLS } from '../../models/skills.values';
import { TypeOfSkills } from '../../models/skills.model';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export default class Skills {

  protected readonly backendSkills = signal<string[]>(BACKEND_SKILLS);

  protected readonly databaseSkills = signal<string[]>(DATABASE_SKILLS);

  protected readonly frontendSkills = signal<string[]>(FRONTEND_SKILLS);

  protected readonly toolSkills = signal<string[]>(TOOL_SKILLS);

  protected readonly aiSkills = signal<string[]>(AI_SKILLS);

  protected readonly typeOfSkills = signal<TypeOfSkills[]>(TYPE_OF_SKILLS);
  
}
