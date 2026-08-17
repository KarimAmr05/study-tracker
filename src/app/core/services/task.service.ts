import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Task } from '../models/task.model';

interface ApiTask {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'https://jsonplaceholder.typicode.com/todos';


  getTasks(): Observable<Task[]> {

    return this.http
      .get<ApiTask[]>(`${this.apiUrl}?_limit=8`)
      .pipe(

        map(tasks =>
          tasks.map(task => ({

            id: task.id,

            title: task.title,

            subject: 'General Study',

            priority: 'Medium' as const,

            completed: task.completed,

            createdAt: new Date().toISOString()

          }))
        )

      );

  }

}