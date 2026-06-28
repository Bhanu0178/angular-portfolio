import { Component, signal } from '@angular/core';
import  MainLayout  from './layout/main-layout/main-layout';

@Component({
  selector: 'app-root',
  imports: [MainLayout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export default class App {
  protected readonly title = signal('portfolio-angular');
}
