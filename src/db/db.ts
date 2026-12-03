import {SQLiteDatabase} from "expo-sqlite";

export const initDb = async (db: SQLiteDatabase) => {

  const taskColumns = await db.getAllAsync('PRAGMA table_info(tasks)');

  // console.table(taskColumns);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY_KEY,
        start_time TEXT,
        duration INTEGER,
        status TEXT,
        title TEXT,
        description TEXT
    )
  `);
}