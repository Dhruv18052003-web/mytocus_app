export type Priority = 'high' | 'medium' | 'low';
export type SortBy = 'created' | 'dueDate' | 'priority' | 'alphabetical';

export interface ITask {
  readonly id: number;
  title: string;
  description: string | null;
  isCompleted: boolean;
  categoryId: number | null;
  priority: Priority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export type TaskCreate = Pick<ITask, 'title'> & Partial<Pick<ITask, 'description' | 'categoryId' | 'priority' | 'dueDate'>>;
export type TaskUpdate = Partial<Pick<ITask, 'title' | 'description' | 'isCompleted' | 'categoryId' | 'priority' | 'dueDate'>>;
