import {Priority} from './task';

export type StatusFilter = 'all' | 'active' | 'completed';

export interface IFilterState {
  status: StatusFilter;
  categoryId: number | null;
  priority: Priority | null;
}

export const DEFAULT_FILTERS: IFilterState = {
  status: 'all',
  categoryId: null,
  priority: null,
};
