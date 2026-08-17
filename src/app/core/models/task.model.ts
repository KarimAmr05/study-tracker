export interface Task {
  id: number;
  title: string;
  subject: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
  createdAt: string;
}