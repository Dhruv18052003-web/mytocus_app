import {ITask} from '../types/task';
import {IFilterState} from '../types/filter';

export const applyFilters = (tasks: ITask[], filters: IFilterState): ITask[] => {
  return tasks.filter(task => {
    if (filters.status === 'active' && task.isCompleted) {
      return false;
    }
    if (filters.status === 'completed' && !task.isCompleted) {
      return false;
    }
    if (filters.categoryId !== null && task.categoryId !== filters.categoryId) {
      return false;
    }
    if (filters.priority !== null && task.priority !== filters.priority) {
      return false;
    }
    return true;
  });
};
