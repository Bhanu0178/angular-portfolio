import { Component, signal } from '@angular/core';
import { ConnectWithMe, ContactInfo } from '../../models/contact.model';
import { CONNECT_WITH_ME, CONTACT_INFO } from '../../models/contact.values';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export default class Contact {
  protected readonly contactList = signal<ContactInfo[]>(CONTACT_INFO);

  protected readonly connectWithMe = signal<ConnectWithMe[]>(CONNECT_WITH_ME);
}
