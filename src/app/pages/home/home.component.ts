import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TaskStore } from '../../core/store/task.store';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  readonly store = inject(TaskStore);

  readonly studyTips = [
    {
      icon: '🎯',
      title: 'Set clear goals',
      description:
        'Break large study goals into smaller tasks that are easier to complete.'
    },
    {
      icon: '⏱️',
      title: 'Stay consistent',
      description:
        'Regular study sessions help you build better habits and retain more information.'
    },
    {
      icon: '🧠',
      title: 'Learn actively',
      description:
        'Practice what you learn instead of only reading or watching tutorials.'
    }
  ];

}