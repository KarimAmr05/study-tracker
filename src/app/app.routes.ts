import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { TasksComponent } from './pages/tasks/tasks.component';
import { AddTaskComponent } from './pages/add-task/add-task.component';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'tasks',
    component: TasksComponent
  },

  {
    path: 'add-task',
    component: AddTaskComponent
  },

  {
    path: '**',
    redirectTo: ''
  }

];