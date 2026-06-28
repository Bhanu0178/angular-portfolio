import { Component, signal } from '@angular/core';
import { CertificationInfo, EducationInfo } from '../../models/about.model';
import { CERTIFICATION_INFO, EDUCATION_INFO } from '../../models/about.values';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export default class About {
  protected readonly educationInfo = signal<EducationInfo[]>(EDUCATION_INFO);

  protected readonly certificationInfo = signal<CertificationInfo[]>(CERTIFICATION_INFO);
}
