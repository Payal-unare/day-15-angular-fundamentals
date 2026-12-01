import { Component, inject } from '@angular/core';
import { TaskCardComponent } from './features/tasks/components/task-card/task-card';
import { TaskService } from './features/tasks/services/task';
import { Task } from './features/tasks/models/task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private taskService = inject(TaskService);

  tasks = this.taskService.tasks;
  activeView: 'tasks' | 'overview' | 'settings' = 'tasks';
  showCompleted = true;

  get completedCount(): number {
    return this.tasks().filter(task => task.completed).length;
  }

  get remainingCount(): number {
    return this.tasks().filter(task => !task.completed).length;
  }

  get progress(): number {
    return this.tasks().length
      ? Math.round((this.completedCount / this.tasks().length) * 100)
      : 0;
  }

  get highPriorityCount(): number {
    return this.tasks().filter(task => task.priority === 'High' && !task.completed).length;
  }

  get mediumPriorityCount(): number {
    return this.tasks().filter(task => task.priority === 'Medium' && !task.completed).length;
  }

  get lowPriorityCount(): number {
    return this.tasks().filter(task => task.priority === 'Low' && !task.completed).length;
  }

  get visibleTasks(): Task[] {
    return this.showCompleted
      ? this.tasks()
      : this.tasks().filter(task => !task.completed);
  }

  setView(view: 'tasks' | 'overview' | 'settings'): void {
    this.activeView = view;
  }

  setShowCompleted(event: Event): void {
    this.showCompleted = (event.target as HTMLInputElement).checked;
  }

  addTask(title: string, category: string, priority: string): void {
    if (!title.trim() || !['Low', 'Medium', 'High'].includes(priority)) return;
    this.taskService.addTask(title, category, priority as Task['priority']);
  }

  toggleTask(id: number): void {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
  }
}