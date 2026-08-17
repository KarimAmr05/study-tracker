import {
  Component,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  TaskStore
} from '../../core/store/task.store';


@Component({

  selector: 'app-add-task',

  imports: [
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './add-task.component.html',

  styleUrl: './add-task.component.scss'

})
export class AddTaskComponent {

  private readonly fb = inject(FormBuilder);

  private readonly router = inject(Router);

  private readonly taskStore = inject(TaskStore);


  taskForm = this.fb.nonNullable.group({

    title: [
      '',
      [
        Validators.required,
        Validators.minLength(3)
      ]
    ],

    subject: [
      '',
      Validators.required
    ],

    priority: [
      'Medium' as 'Low' | 'Medium' | 'High',
      Validators.required
    ]

  });


  submit(): void {

    if (this.taskForm.invalid) {

      this.taskForm.markAllAsTouched();

      return;

    }


    const formValue =
      this.taskForm.getRawValue();


    this.taskStore.addTask({

      id: Date.now(),

      title: formValue.title,

      subject: formValue.subject,

      priority: formValue.priority,

      completed: false,

      createdAt: new Date().toISOString()

    });


    this.taskForm.reset({

      title: '',

      subject: '',

      priority: 'Medium'

    });


    this.router.navigate(['/tasks']);

  }

}