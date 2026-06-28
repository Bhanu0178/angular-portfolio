import { Component, signal } from '@angular/core';
import { CONTACT_INFO, TOP_SKILLS, WHAT_I_DO } from '../../models/profile.values';
import { ContactInfo, WhatIDo } from '../../models/profile.model';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export default class Profile {

  protected readonly contactInfo = signal<ContactInfo>(CONTACT_INFO);

  protected readonly topSkills = signal<string[]>(TOP_SKILLS);

  protected readonly whatIDo = signal<WhatIDo[]>(WHAT_I_DO);
}
