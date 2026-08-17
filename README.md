# 📚 Study Tracker

A small Angular application created as a coursework project.

The application demonstrates core Angular concepts including:

- Component communication
- Data binding
- Directives / Angular control flow
- Pipes
- Dependency Injection
- Services
- API calling
- Routing
- Reactive Forms

## Features

- View study tasks from an external API
- Mark tasks as completed
- Add a study task
- Navigate between application pages
- Form validation
- API error handling

## API

The application uses JSONPlaceholder:

https://jsonplaceholder.typicode.com/todos

## Angular Concepts

### Component Communication

`TasksComponent` passes a task to `TaskCardComponent` using `@Input()`.

`TaskCardComponent` sends the completed task ID back using `@Output()`.

### Data Binding

The project demonstrates:

- Interpolation
- Property binding
- Event binding
- Form binding

### Directives / Control Flow

The application uses Angular control flow such as:

- `@if`
- `@for`
- `[class...]`

### Pipes

The project uses:

- `titlecase`
- `date`

### Dependency Injection

Angular's `inject()` function is used to inject:

- `TaskService`
- `FormBuilder`
- `Router`
- `HttpClient`

### Services

`TaskService` is responsible for communicating with the external API.

### API Calling

Tasks are loaded from JSONPlaceholder using Angular `HttpClient`.

### Routing

The application contains:

- `/`
- `/tasks`
- `/add-task`

### Reactive Forms

The Add Task page uses Angular Reactive Forms with validation.

## Running the Project

Install dependencies:

```bash
npm install