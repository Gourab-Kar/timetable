import {SQLiteDatabase} from "expo-sqlite";

interface TaskByDatesProp {
  dates: Array<String>,
  db: SQLiteDatabase
}

export const initDb = async (db: SQLiteDatabase) => {

  const taskColumns = await db.getAllAsync('PRAGMA table_info(tasks)');

  console.table(taskColumns);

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
};

export const getTaskByDates = async (props: TaskByDatesProp) => {
  const {dates=[], db} = props;
  const taskByDates = [];

  for (let i=0; i<dates.length; i++) {
    const thisDate = dates[i];

    const tasksByDate = await db.getAllAsync('SELECT * FROM tasks WHERE date=?', [thisDate]);

    taskByDates.push({
      date: thisDate,
      tasks: tasksByDate
    });
  }

  return taskByDates;
}