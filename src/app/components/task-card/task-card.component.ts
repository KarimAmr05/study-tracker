import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  DatePipe,
  TitleCasePipe
} from '@angular/common';

import { Task } from '../../core/models/task.model';

@Component({
  selector: 'app-task-card',
  imports: [
    DatePipe,
    TitleCasePipe
  ],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss'
})
export class TaskCardComponent {

  @Input({
    required: true
  })
  task!: Task;

  @Output()
  completed = new EventEmitter<number>();

  completeTask(): void {
    this.completed.emit(this.task.id);
  }
}