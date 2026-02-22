import SQLite, {SQLiteDatabase} from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

let db: SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLiteDatabase> => {
  if (db) {
    return db;
  }

  db = await SQLite.openDatabase({name: 'mytocus.db', location: 'default'});
  await db.executeSql('PRAGMA foreign_keys = ON;');
  await createTables();
  return db;
};

const createTables = async (): Promise<void> => {
  const database = db!;

  // Categories table
  await database.executeSql(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE COLLATE NOCASE,
      color TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Tasks table
  await database.executeSql(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      is_completed INTEGER DEFAULT 0,
      category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      priority TEXT DEFAULT 'medium' CHECK(priority IN ('high', 'medium', 'low')),
      due_date TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Indexes
  await database.executeSql(
    'CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);',
  );
  await database.executeSql(
    'CREATE INDEX IF NOT EXISTS idx_tasks_is_completed ON tasks(is_completed);',
  );
  await database.executeSql(
    'CREATE INDEX IF NOT EXISTS idx_tasks_category_id ON tasks(category_id);',
  );
  await database.executeSql(
    'CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);',
  );
  await database.executeSql(
    'CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);',
  );
};

export const closeDatabase = async (): Promise<void> => {
  if (db) {
    await db.close();
    db = null;
  }
};
