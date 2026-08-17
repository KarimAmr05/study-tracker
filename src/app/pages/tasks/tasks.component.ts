import {
  Component,
  inject
} from '@angular/core';

import {
  RouterLink
} from '@angular/router';

import {
  TaskCardComponent
} from '../../components/task-card/task-card.component';

import {
  TaskStore
} from '../../core/store/task.store';


@Component({

  selector: 'app-tasks',

  imports: [
    RouterLink,
    TaskCardComponent
  ],

  templateUrl: './tasks.component.html',

  styleUrl: './tasks.component.scss'

})
export class TasksComponent {

  readonly store = inject(TaskStore);


  setFilter(
    filter: 'all' | 'pending' | 'completed'
  ): void {

    this.store.setFilter(filter);

  }


  completeTask(id: number): void {

    this.store.completeTask(id);

  }


  refresh(): void {

    this.store.loadTasks();

  }

}