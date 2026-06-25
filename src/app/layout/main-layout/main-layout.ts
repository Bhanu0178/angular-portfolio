import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { NAV_ITEMS, NavItem } from '../../model/nav-item';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLinkActive, RouterLinkWithHref],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  protected readonly navItems = signal<NavItem[]>(NAV_ITEMS);
}
