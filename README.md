# 📚 Study Tracker

A small Angular application created as a coursework project demonstrating modern Angular best practices and core concepts.

## Overview

The application provides a simple task management interface where users can view study tasks from an external API, mark tasks as completed, and add new tasks. The project serves as a practical guide to understanding Angular fundamentals and recommended patterns.

**Key Technologies:**
- Angular v20+
- TypeScript
- Reactive Forms
- Standalone Components
- SCSS

## Features

- 📖 **View Study Tasks** - Fetch and display study tasks from an external API
- ✅ **Mark Completed** - Toggle task completion status
- ➕ **Add Tasks** - Create new study tasks via a form-driven interface
- 🧭 **Navigation** - Multi-page application with routing
- ✔️ **Form Validation** - Comprehensive input validation on the add-task form
- ⚠️ **Error Handling** - Graceful handling of API failures and user errors

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── task-card/              # Reusable task card component
│   │       ├── task-card.component.ts
│   │       ├── task-card.component.html
│   │       └── task-card.component.scss
│   ├── core/
│   │   ├── models/
│   │   │   └── task.model.ts        # TypeScript interface for tasks
│   │   ├── services/
│   │   │   └── task.service.ts      # API communication service
│   │   └── store/
│   │       └── task.store.ts        # Application state management
│   ├── pages/
│   │   ├── home/                    # Landing page
│   │   ├── tasks/                   # Tasks list page
│   │   └── add-task/                # Add new task form page
│   ├── app.config.ts                # Application configuration
│   ├── app.routes.ts                # Route definitions
│   ├── app.component.ts             # Root component
│   └── app.component.scss
├── main.ts                          # Application entry point
├── styles.scss                      # Global styles
└── index.html                       # HTML template
```

## API

The application uses **JSONPlaceholder**, a free online mock REST API for testing and prototyping:

**Endpoint:** `https://jsonplaceholder.typicode.com/todos`

This provides sample task data without requiring a backend server.

## Angular Concepts & Implementation

### Component Communication

**Pattern:** Parent-to-child and child-to-parent communication

- `TasksComponent` passes task data to `TaskCardComponent` using `@Input()`
- `TaskCardComponent` emits completion events back to parent using `@Output()`
- Demonstrates unidirectional data flow best practices

**Example:**
```typescript
// Parent
@Component({ template: '<app-task-card [task]="task" (taskCompleted)="onTaskCompleted($event)" />' })

// Child receives data and emits events
@Input() task!: Task;
@Output() taskCompleted = new EventEmitter<number>();
```

### Data Binding

The project demonstrates Angular's reactive data binding capabilities:

- **Interpolation** `{{ }}` - Display dynamic values in templates
- **Property Binding** `[property]` - Bind component properties to DOM attributes
- **Event Binding** `(event)` - Listen and respond to user interactions
- **Form Binding** `[(ngModel)]` / `formControl` - Two-way and reactive form binding

### Directives & Control Flow

Modern Angular control flow syntax (Angular 17+):

- `@if` - Conditional rendering
- `@for` - List rendering with optimized change detection
- `[class]` / `[style]` - Dynamic class and style bindings

**Benefits:** Better readability, improved performance, and no need for `*ngIf` or `*ngFor`

### Pipes

Data transformation using Angular pipes:

- `titlecase` - Capitalize first letter of each word
- `date` - Format dates for display

### Dependency Injection

Angular's `inject()` function provides services to components:

- `TaskService` - Handles API communication
- `FormBuilder` - Builds reactive forms
- `Router` - Manages navigation
- `HttpClient` - Makes HTTP requests

Using `inject()` is the modern pattern for dependency injection in standalone components.

### Services

**TaskService** encapsulates all API-related logic:
- Fetches tasks from JSONPlaceholder
- Handles HTTP errors
- Provides data to components through observables

Follows the single responsibility principle.

### Routing

The application defines three main routes:

- `/` - Home page
- `/tasks` - View all tasks
- `/add-task` - Add a new task form

Routes are defined in `app.routes.ts` and managed by Angular Router.

### Reactive Forms

The Add Task page uses **Angular Reactive Forms** for robust form handling:

- **FormBuilder** - Declarative form construction
- **Validators** - Built-in validation (required, min/max length, etc.)
- **Form State** - Track form validity, dirty state, and error messages
- **Type Safety** - Full TypeScript support

Benefits over template-driven forms: easier testing, better control, and improved scalability.

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Angular CLI (optional, but recommended)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:4200`

3. **Build for production:**
   ```bash
   npm run build
   ```
   Output will be in the `dist/` directory

### Development

4. **Run tests:**
   ```bash
   npm test
   ```

5. **Lint your code:**
   ```bash
   npm run lint
   ```

## Project Goals

This is a coursework project demonstrating:
- ✓ Clean, maintainable Angular code
- ✓ Best practices and modern patterns
- ✓ Practical implementation of core concepts
- ✓ Simple architecture without over-engineering
- ✓ TypeScript for type safety