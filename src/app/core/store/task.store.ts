import {
  computed,
  inject
} from '@angular/core';

import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState
} from '@ngrx/signals';

import {
  catchError,
  of,
  tap
} from 'rxjs';

import {
  Task
} from '../models/task.model';

import {
  TaskService
} from '../services/task.service';


interface TaskState {

  tasks: Task[];

  loading: boolean;

  error: string | null;

  filter: 'all' | 'pending' | 'completed';

}


const initialState: TaskState = {

  tasks: [],

  loading: false,

  error: null,

  filter: 'all'

};


export const TaskStore = signalStore(

  {
    providedIn: 'root'
  },


  // =========================
  // STATE
  // =========================

  withState(initialState),


  // =========================
  // COMPUTED SIGNALS
  // =========================

  withComputed(({ tasks, filter }) => ({

    completedTasks: computed(() =>
      tasks().filter(task => task.completed)
    ),


    pendingTasks: computed(() =>
      tasks().filter(task => !task.completed)
    ),


    completedCount: computed(() =>
      tasks().filter(task => task.completed).length
    ),


    pendingCount: computed(() =>
      tasks().filter(task => !task.completed).length
    ),


    progressPercentage: computed(() => {

      const total = tasks().length;

      if (total === 0) {
        return 0;
      }

      const completed =
        tasks().filter(task => task.completed).length;

      return Math.round(
        (completed / total) * 100
      );

    }),


    filteredTasks: computed(() => {

      const currentFilter = filter();

      if (currentFilter === 'completed') {

        return tasks().filter(
          task => task.completed
        );

      }

      if (currentFilter === 'pending') {

        return tasks().filter(
          task => !task.completed
        );

      }

      return tasks();

    })

  })),


  // =========================
  // METHODS
  // =========================

  withMethods(
    (
      store,
      taskService = inject(TaskService)
    ) => ({

      loadTasks(): void {

        patchState(store, {

          loading: true,

          error: null

        });


        taskService
          .getTasks()

          .pipe(

            tap(tasks => {

              patchState(store, {

                tasks,

                loading: false

              });

            }),

            catchError(() => {

              patchState(store, {

                loading: false,

                error:
                  'Unable to load study tasks.'

              });

              return of([]);

            })

          )

          .subscribe();

      },


      addTask(task: Task): void {

        patchState(store, state => ({

          tasks: [

            task,

            ...state.tasks

          ]

        }));

      },


      completeTask(id: number): void {

        patchState(store, state => ({

          tasks: state.tasks.map(task =>

            task.id === id

              ? {
                  ...task,
                  completed: true
                }

              : task

          )

        }));

      },


      setFilter(
        filter: 'all' | 'pending' | 'completed'
      ): void {

        patchState(store, {

          filter

        });

      },


      clearError(): void {

        patchState(store, {

          error: null

        });

      }

    })
  ),


  // =========================
  // STORE LIFECYCLE
  // =========================

  withHooks({

    onInit(store) {

      store.loadTasks();

    }

  })

);