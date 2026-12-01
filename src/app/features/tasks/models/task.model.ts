export interface Task {
  id: number;
  title: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
}