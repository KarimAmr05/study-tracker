import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Task } from '../models/task.model';

interface DummyTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

interface DummyTodoResponse {
  todos: DummyTodo[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'https://dummyjson.com/todos?limit=8';

  getTasks(): Observable<Task[]> {

    return this.http
      .get<DummyTodoResponse>(this.apiUrl)
      .pipe(
        map(response =>
          response.todos.map(todo => ({
            id: todo.id,
            title: todo.todo,
            subject: 'General Study',
            priority: 'Medium' as const,
            completed: todo.completed,
            createdAt: new Date().toISOString()
          }))
        )
      );

  }
}