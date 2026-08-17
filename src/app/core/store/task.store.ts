import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState
} from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';

import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';

const STORAGE_KEY = 'study-tracker-tasks';

type TaskFilter = 'all' | 'pending' | 'completed';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filter: TaskFilter;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  filter: 'all'
};

export const TaskStore = signalStore(
  { providedIn: 'root' },

  // =========================
  // STATE
  // =========================

  withState(initialState),

  // =========================
  // COMPUTED STATE
  // =========================

  withComputed(store => ({

    completedCount: computed(
      () =>
        store.tasks().filter(task => task.completed).length
    ),

    pendingCount: computed(
      () =>
        store.tasks().filter(task => !task.completed).length
    ),

    progressPercentage: computed(() => {

      const total = store.tasks().length;

      if (total === 0) {
        return 0;
      }

      const completed =
        store.tasks().filter(task => task.completed).length;

      return Math.round((completed / total) * 100);
    }),

    filteredTasks: computed(() => {

      const tasks = store.tasks();
      const filter = store.filter();

      switch (filter) {

        case 'completed':
          return tasks.filter(task => task.completed);

        case 'pending':
          return tasks.filter(task => !task.completed);

        default:
          return tasks;
      }
    })

  })),

  // =========================
  // METHODS
  // =========================

  withMethods((store, taskService = inject(TaskService)) => ({

    async loadTasks(): Promise<void> {

      patchState(store, {
        loading: true,
        error: null
      });

      try {

        const savedTasks = localStorage.getItem(STORAGE_KEY);

        // If tasks were previously saved,
        // use them instead of calling the API.
        if (savedTasks) {

          const tasks: Task[] = JSON.parse(savedTasks);

          patchState(store, {
            tasks,
            loading: false
          });

          return;
        }

        // Otherwise load initial tasks from the API.
        const tasks = await firstValueFrom(
          taskService.getTasks()
        );

        patchState(store, {
          tasks,
          loading: false
        });

        this.saveTasks(tasks);

      } catch {

        patchState(store, {
          loading: false,
          error: 'Unable to load study tasks.'
        });

      }
    },


    // =========================
    // ADD TASK
    // =========================

    addTask(task: Task): void {

      const tasks = [
        ...store.tasks(),
        task
      ];

      patchState(store, {
        tasks
      });

      this.saveTasks(tasks);
    },


// =========================
// COMPLETE TASK
// =========================

completeTask(id: number): void {

  const tasks = store.tasks().map(task =>
    task.id === id
      ? {
          ...task,
          completed: true
        }
      : task
  );

  patchState(store, {
    tasks
  });

  this.saveTasks(tasks);
},


// =========================
// TOGGLE TASK
// =========================

toggleTask(id: number): void {

  const tasks = store.tasks().map(task =>
    task.id === id
      ? {
          ...task,
          completed: !task.completed
        }
      : task
  );

  patchState(store, {
    tasks
  });

  this.saveTasks(tasks);
},


    // =========================
    // DELETE TASK
    // =========================

    deleteTask(id: number): void {

      const tasks = store.tasks().filter(
        task => task.id !== id
      );

      patchState(store, {
        tasks
      });

      this.saveTasks(tasks);
    },


    // =========================
    // FILTER
    // =========================

    setFilter(filter: TaskFilter): void {

      patchState(store, {
        filter
      });

    },


    // =========================
    // SAVE
    // =========================

    saveTasks(tasks: Task[]): void {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
      );

    }

  })),

  // =========================
  // INITIALIZATION
  // =========================

  withHooks({
    onInit(store) {

      store.loadTasks();

    }
  })
);