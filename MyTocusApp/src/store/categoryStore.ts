import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ICategory} from '../types/category';
import * as categoryService from '../services/categoryService';

const FILTER_KEY = 'category_filter';

interface ICategoryStore {
  categories: ICategory[];
  selectedFilter: number | null;
  isLoading: boolean;
  fetchCategories: () => Promise<void>;
  addCategory: (name: string, color: string) => Promise<ICategory>;
  updateCategory: (id: number, updates: {name?: string; color?: string}) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;
  setFilter: (categoryId: number | null) => Promise<void>;
  loadFilter: () => Promise<void>;
}

export const useCategoryStore = create<ICategoryStore>(set => ({
  categories: [],
  selectedFilter: null,
  isLoading: false,

  fetchCategories: async () => {
    set({isLoading: true});
    try {
      const categories = await categoryService.getAllCategories();
      set({categories, isLoading: false});
    } catch {
      set({isLoading: false});
    }
  },

  addCategory: async (name: string, color: string) => {
    const category = await categoryService.createCategory({name, color});
    set(state => ({categories: [...state.categories, category].sort((a, b) => a.name.localeCompare(b.name))}));
    return category;
  },

  updateCategory: async (id: number, updates: {name?: string; color?: string}) => {
    const updated = await categoryService.updateCategory(id, updates);
    set(state => ({
      categories: state.categories.map(c => (c.id === id ? updated : c)).sort((a, b) => a.name.localeCompare(b.name)),
    }));
  },

  deleteCategory: async (id: number) => {
    await categoryService.deleteCategory(id);
    set(state => ({
      categories: state.categories.filter(c => c.id !== id),
      selectedFilter: state.selectedFilter === id ? null : state.selectedFilter,
    }));
  },

  setFilter: async (categoryId: number | null) => {
    set({selectedFilter: categoryId});
    await AsyncStorage.setItem(FILTER_KEY, categoryId === null ? '' : String(categoryId));
  },

  loadFilter: async () => {
    const value = await AsyncStorage.getItem(FILTER_KEY);
    set({selectedFilter: value ? Number(value) : null});
  },
}));
