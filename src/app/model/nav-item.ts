export interface NavItem {
  label: string;
  route: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    route: 'profile',
  },
  {
    label: 'About',
    route: 'about',
  },
  {
    label: 'Experience',
    route: 'experience',
  },
  {
    label: 'Skills',
    route: 'skills',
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
