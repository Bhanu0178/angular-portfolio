import { Component, signal } from '@angular/core';
import { NAV_ITEMS, NavItem } from '../../model/nav-item';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export default class MainLayout {
  protected readonly navItems = signal<NavItem[]>(NAV_ITEMS);

  protected isMenuOpen = false;

}
