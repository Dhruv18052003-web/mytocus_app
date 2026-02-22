import {getDatabase} from './database';
import {ITask, TaskCreate, TaskUpdate, SortBy, Priority} from '../types/task';

const mapRowToTask = (row: any): ITask => ({
  id: row.id,
  title: row.title,
  description: row.description,
  isCompleted: row.is_completed === 1,
  categoryId: row.category_id,
  priority: row.priority || 'medium',
  dueDate: row.due_date,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const getOrderByClause = (sortBy: SortBy): string => {
  switch (sortBy) {
    case 'dueDate':
      return 'due_date IS NULL, due_date ASC';
    case 'priority':
      return "CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 WHEN 'low' THEN 3 END";
    case 'alphabetical':
      return 'title COLLATE NOCASE ASC';
    default:
      return 'created_at DESC';
  }
};

export const getAllTasks = async (categoryId?: number | null, sortBy: SortBy = 'created'): Promise<ITask[]> => {
  const db = await getDatabase();
  let query = 'SELECT * FROM tasks';
  const params: any[] = [];

  if (categoryId !== undefined) {
    query += categoryId === null ? ' WHERE category_id IS NULL' : ' WHERE category_id = ?';
    if (categoryId !== null) {
      params.push(categoryId);
    }
  }
  query += ` ORDER BY ${getOrderByClause(sortBy)}`;

  const [results] = await db.executeSql(query, params);
  const tasks: ITask[] = [];
  for (let i = 0; i < results.rows.length; i++) {
    tasks.push(mapRowToTask(results.rows.item(i)));
  }
  return tasks;
};

export const getTaskById = async (id: number): Promise<ITask | null> => {
  const db = await getDatabase();
  const [results] = await db.executeSql('SELECT * FROM tasks WHERE id = ?', [id]);
  if (results.rows.length === 0) {
    return null;
  }
  return mapRowToTask(results.rows.item(0));
};

export const createTask = async (data: TaskCreate): Promise<ITask> => {
  const db = await getDatabase();
  const now = new Date().toISOString();
  const priority: Priority = data.priority ?? 'medium';
  const [result] = await db.executeSql(
    'INSERT INTO tasks (title, description, category_id, priority, due_date, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [data.title, data.description ?? null, data.categoryId ?? null, priority, data.dueDate ?? null, now, now],
  );
  return {
    id: result.insertId,
    title: data.title,
    description: data.description ?? null,
    isCompleted: false,
    categoryId: data.categoryId ?? null,
    priority,
    dueDate: data.dueDate ?? null,
    createdAt: now,
    updatedAt: now,
  };
};

export const updateTask = async (id: number, updates: TaskUpdate): Promise<ITask> => {
  const db = await getDatabase();
  const now = new Date().toISOString();
  const fields: string[] = ['updated_at = ?'];
  const values: any[] = [now];

  if (updates.title !== undefined) {
    fields.push('title = ?');
    values.push(updates.title);
  }
  if (updates.description !== undefined) {
    fields.push('description = ?');
    values.push(updates.description);
  }
  if (updates.isCompleted !== undefined) {
    fields.push('is_completed = ?');
    values.push(updates.isCompleted ? 1 : 0);
  }
  if (updates.categoryId !== undefined) {
    fields.push('category_id = ?');
    values.push(updates.categoryId);
  }
  if (updates.priority !== undefined) {
    fields.push('priority = ?');
    values.push(updates.priority);
  }
  if (updates.dueDate !== undefined) {
    fields.push('due_date = ?');
    values.push(updates.dueDate);
  }

  values.push(id);
  await db.executeSql(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, values);

  const task = await getTaskById(id);
  if (!task) {
    throw new Error('Task not found');
  }
  return task;
};

export const deleteTask = async (id: number): Promise<void> => {
  const db = await getDatabase();
  await db.executeSql('DELETE FROM tasks WHERE id = ?', [id]);
};

export const toggleComplete = async (id: number): Promise<ITask> => {
  const task = await getTaskById(id);
  if (!task) {
    throw new Error('Task not found');
  }
  return updateTask(id, {isCompleted: !task.isCompleted});
};
