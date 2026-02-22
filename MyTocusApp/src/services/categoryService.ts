import {getDatabase} from './database';
import {ICategory, CategoryCreate, CategoryUpdate} from '../types/category';

const mapRowToCategory = (row: any): ICategory => ({
  id: row.id,
  name: row.name,
  color: row.color,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const getAllCategories = async (): Promise<ICategory[]> => {
  const db = await getDatabase();
  const [results] = await db.executeSql(
    'SELECT * FROM categories ORDER BY name COLLATE NOCASE',
  );
  const categories: ICategory[] = [];
  for (let i = 0; i < results.rows.length; i++) {
    categories.push(mapRowToCategory(results.rows.item(i)));
  }
  return categories;
};

export const getCategoryById = async (id: number): Promise<ICategory | null> => {
  const db = await getDatabase();
  const [results] = await db.executeSql('SELECT * FROM categories WHERE id = ?', [id]);
  if (results.rows.length === 0) {
    return null;
  }
  return mapRowToCategory(results.rows.item(0));
};

export const checkNameExists = async (name: string, excludeId?: number): Promise<boolean> => {
  const db = await getDatabase();
  const query = excludeId
    ? 'SELECT id FROM categories WHERE name = ? COLLATE NOCASE AND id != ?'
    : 'SELECT id FROM categories WHERE name = ? COLLATE NOCASE';
  const params = excludeId ? [name, excludeId] : [name];
  const [results] = await db.executeSql(query, params);
  return results.rows.length > 0;
};

export const createCategory = async (data: CategoryCreate): Promise<ICategory> => {
  if (await checkNameExists(data.name)) {
    throw new Error('Category name must be unique');
  }
  const db = await getDatabase();
  const now = new Date().toISOString();
  const [result] = await db.executeSql(
    'INSERT INTO categories (name, color, created_at, updated_at) VALUES (?, ?, ?, ?)',
    [data.name.trim(), data.color, now, now],
  );
  return {
    id: result.insertId,
    name: data.name.trim(),
    color: data.color,
    createdAt: now,
    updatedAt: now,
  };
};

export const updateCategory = async (id: number, updates: CategoryUpdate): Promise<ICategory> => {
  if (updates.name && await checkNameExists(updates.name, id)) {
    throw new Error('Category name must be unique');
  }
  const db = await getDatabase();
  const now = new Date().toISOString();
  const fields: string[] = ['updated_at = ?'];
  const values: any[] = [now];

  if (updates.name !== undefined) {
    fields.push('name = ?');
    values.push(updates.name.trim());
  }
  if (updates.color !== undefined) {
    fields.push('color = ?');
    values.push(updates.color);
  }

  values.push(id);
  await db.executeSql(`UPDATE categories SET ${fields.join(', ')} WHERE id = ?`, values);

  const category = await getCategoryById(id);
  if (!category) {
    throw new Error('Category not found');
  }
  return category;
};

export const deleteCategory = async (id: number): Promise<void> => {
  const db = await getDatabase();
  await db.executeSql('DELETE FROM categories WHERE id = ?', [id]);
};

export const getTaskCountByCategory = async (categoryId: number | null): Promise<number> => {
  const db = await getDatabase();
  const query = categoryId === null
    ? 'SELECT COUNT(*) as count FROM tasks WHERE category_id IS NULL'
    : 'SELECT COUNT(*) as count FROM tasks WHERE category_id = ?';
  const params = categoryId === null ? [] : [categoryId];
  const [results] = await db.executeSql(query, params);
  return results.rows.item(0).count;
};
