import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  tasks = signal<Task[]>([
    { id: 1, title: 'Complete Angular fundamentals', category: 'Learning', priority: 'High', completed: false },
    { id: 2, title: 'Build reusable components', category: 'Development', priority: 'Medium', completed: true },
    { id: 3, title: 'Review project documentation', category: 'Documentation', priority: 'Low', completed: false }
  ]);

  addTask(title: string, category: string, priority: Task['priority']): void {
    if (!title.trim()) return;

    this.tasks.update(tasks => [
      {
        id: Date.now(),
        title: title.trim(),
        category,
        priority,
        completed: false
      },
      ...tasks
    ]);
  }

  toggleTask(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  deleteTask(id: number): void {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
  }
}