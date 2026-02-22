import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ITask, SortBy, Priority} from '../types/task';
import * as taskService from '../services/taskService';

const SORT_KEY = 'task_sort';

interface ITaskStore {
  tasks: ITask[];
  isLoading: boolean;
  error: string | null;
  sortBy: SortBy;
  fetchTasks: (categoryId?: number | null) => Promise<void>;
  addTask: (title: string, description?: string, categoryId?: number | null, priority?: Priority, dueDate?: string | null) => Promise<ITask>;
  updateTask: (id: number, updates: Partial<ITask>) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  toggleComplete: (id: number) => Promise<void>;
  setSortBy: (sort: SortBy) => Promise<void>;
  loadSortBy: () => Promise<void>;
}

export const useTaskStore = create<ITaskStore>((set, get) => ({
  tasks: [],
  isLoading: false,
  error: null,
  sortBy: 'created',

  fetchTasks: async (categoryId?: number | null) => {
    set({isLoading: true, error: null});
    try {
      const tasks = await taskService.getAllTasks(categoryId, get().sortBy);
      set({tasks, isLoading: false});
    } catch (e) {
      set({error: (e as Error).message, isLoading: false});
    }
  },

  addTask: async (title: string, description?: string, categoryId?: number | null, priority?: Priority, dueDate?: string | null) => {
    const task = await taskService.createTask({title, description, categoryId, priority, dueDate});
    set(state => ({tasks: [task, ...state.tasks]}));
    return task;
  },

  updateTask: async (id: number, updates: Partial<ITask>) => {
    const updated = await taskService.updateTask(id, updates);
    set(state => ({
      tasks: state.tasks.map(t => (t.id === id ? updated : t)),
    }));
  },

  deleteTask: async (id: number) => {
    await taskService.deleteTask(id);
    set(state => ({tasks: state.tasks.filter(t => t.id !== id)}));
  },

  toggleComplete: async (id: number) => {
    const task = get().tasks.find(t => t.id === id);
    if (!task) {
      return;
    }

    set(state => ({
      tasks: state.tasks.map(t =>
        t.id === id ? {...t, isCompleted: !t.isCompleted} : t,
      ),
    }));

    try {
      await taskService.toggleComplete(id);
    } catch (e) {
      set(state => ({
        tasks: state.tasks.map(t =>
          t.id === id ? {...t, isCompleted: task.isCompleted} : t,
        ),
      }));
      throw e;
    }
  },

  setSortBy: async (sort: SortBy) => {
    set({sortBy: sort});
    await AsyncStorage.setItem(SORT_KEY, sort);
  },

  loadSortBy: async () => {
    const value = await AsyncStorage.getItem(SORT_KEY);
    if (value) {
      set({sortBy: value as SortBy});
    }
  },
}));
