export interface ICategory {
  readonly id: number;
  name: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export type CategoryCreate = Pick<ICategory, 'name' | 'color'>;
export type CategoryUpdate = Partial<Pick<ICategory, 'name' | 'color'>>;
