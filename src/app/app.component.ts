import { Component } from '@angular/core';
import { AppComponents } from './app.imports';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [...AppComponents, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'agentic-ai-web-poc';
}
