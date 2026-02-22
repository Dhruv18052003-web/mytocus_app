import {isToday, isPast, startOfDay} from 'date-fns';
import {ITask} from '../types/task';

export interface ITodayTasks {
  overdue: ITask[];
  today: ITask[];
}

export const getTodayTasks = (tasks: ITask[]): ITodayTasks => {
  const overdue: ITask[] = [];
  const today: ITask[] = [];

  tasks
    .filter(t => !t.isCompleted && t.dueDate)
    .forEach(task => {
      const dueDate = startOfDay(new Date(task.dueDate!));
      if (isPast(dueDate) && !isToday(dueDate)) {
        overdue.push(task);
      } else if (isToday(dueDate)) {
        today.push(task);
      }
    });

  return {overdue, today};
};
