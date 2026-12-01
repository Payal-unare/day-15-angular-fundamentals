# Day 15 - Angular Fundamentals

## Project Overview

TaskFlow is a responsive task management application developed using Angular 21. It demonstrates components, templates, data binding, services, dependency injection, and Angular project structure.

## Technologies Used

- Angular 21
- TypeScript
- HTML5
- CSS3
- Node.js and npm

## Features

### My Tasks
- Add tasks with title, category, and priority.
- Mark tasks as completed or incomplete.
- Delete tasks.
- View live task statistics.

### Overview
- Total, completed, and remaining tasks.
- Completion progress percentage.
- Pending tasks grouped by priority.

### Settings
- Show or hide completed tasks.
- View application information.

## Angular Concepts Demonstrated

- Standalone and reusable components.
- Templates and property binding.
- Event binding.
- TaskService and dependency injection.
- Angular signals.
- Angular CLI and project structure.

## Project Structure

```text
src/app/
  features/tasks/
    components/task-card/
    models/task.model.ts
    services/task.ts
  app.ts
  app.html
  app.css
```

## Installation

```bash
npm install
ng serve --open
```

Open http://localhost:4200

## Production Build

```bash
ng build
```

## Data Storage

Task data is managed using an Angular service and signals. It is stored in memory and resets when the page is refreshed. No backend database is included.

## Assignment Details

- Day: 15
- Topic: Angular Fundamentals
- Project: TaskFlow - Task Management Application
- Submission: Angular feature page and mentor review

## Project Status

Completed - Day 15 Angular Fundamentals Assignment.