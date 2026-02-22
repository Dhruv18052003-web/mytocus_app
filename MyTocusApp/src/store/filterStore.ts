import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {IFilterState, StatusFilter, DEFAULT_FILTERS} from '../types/filter';
import {Priority} from '../types/task';

const FILTER_KEY = 'task_filters';

interface IFilterStore {
  filters: IFilterState;
  setStatusFilter: (status: StatusFilter) => Promise<void>;
  setCategoryFilter: (categoryId: number | null) => Promise<void>;
  setPriorityFilter: (priority: Priority | null) => Promise<void>;
  clearFilters: () => Promise<void>;
  hasActiveFilters: () => boolean;
  loadFilters: () => Promise<void>;
}

const saveFilters = async (filters: IFilterState) => {
  await AsyncStorage.setItem(FILTER_KEY, JSON.stringify(filters));
};

export const useFilterStore = create<IFilterStore>((set, get) => ({
  filters: DEFAULT_FILTERS,

  setStatusFilter: async (status: StatusFilter) => {
    const filters = {...get().filters, status};
    set({filters});
    await saveFilters(filters);
  },

  setCategoryFilter: async (categoryId: number | null) => {
    const filters = {...get().filters, categoryId};
    set({filters});
    await saveFilters(filters);
  },

  setPriorityFilter: async (priority: Priority | null) => {
    const filters = {...get().filters, priority};
    set({filters});
    await saveFilters(filters);
  },

  clearFilters: async () => {
    set({filters: DEFAULT_FILTERS});
    await saveFilters(DEFAULT_FILTERS);
  },

  hasActiveFilters: () => {
    const {filters} = get();
    return filters.status !== 'all' || filters.categoryId !== null || filters.priority !== null;
  },

  loadFilters: async () => {
    const value = await AsyncStorage.getItem(FILTER_KEY);
    if (value) {
      set({filters: JSON.parse(value)});
    }
  },
}));
