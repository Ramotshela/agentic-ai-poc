import { Component } from '@angular/core';
import { AppComponents } from './app.imports';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [...AppComponents],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'agentic-ai-web-poc';
}
