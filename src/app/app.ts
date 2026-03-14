import { Component, signal } from '@angular/core';
import { Collections } from './components/collections/collections';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Collections],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('coffee-listing');
}
