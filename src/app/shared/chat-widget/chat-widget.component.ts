import { Component } from '@angular/core';
import { UiAgentService } from '../../core/agent';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './chat-widget.component.html',
  styleUrl: './chat-widget.component.scss',
})
export class ChatWidgetComponent {
  form!: FormGroup;

  open = false;
  input = '';
  messages: { from: 'user' | 'agent'; text: string }[] = [];

  constructor(private agent: UiAgentService, private fb: FormBuilder) {}

  toggle() {
    this.open = !this.open;
  }

  send() {
    if (!this.input.trim()) return;

    this.messages.push({ from: 'user', text: this.input });

    const result = this.agent.process(this.input, this.form);

    this.messages.push({ from: 'agent', text: result.reply });
    this.input = '';
  }
}
