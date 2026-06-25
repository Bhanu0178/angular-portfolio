export interface NavItem {
  label: string;
  route: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'About',
    route: 'about',
  },
  {
    label: 'Experience',
    route: 'experience',
  },
  {
    label: 'Projects',
    route: 'projects',
  },
  {
    label: 'Contact',
    route: 'contact',
  },
];
