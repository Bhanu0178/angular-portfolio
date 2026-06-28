import { Component, signal } from '@angular/core';
import { ExperienceInfo } from '../../models/experience.model';
import { EXPERIENCE_INFO } from '../../models/experience.values';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export default class Experience {
  protected readonly experienceInfo = signal<ExperienceInfo[]>(EXPERIENCE_INFO);
}
