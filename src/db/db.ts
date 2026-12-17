import {SQLiteDatabase} from "expo-sqlite";
import {format} from "date-fns/format";

interface TaskByDatesProp {
  dates: Array<String>,
  db: SQLiteDatabase
}

export const initDb = async (db: SQLiteDatabase) => {

  // await db.getAllAsync(`ALTER TABLE tasks DROP COLUMN date`);
  // await db.getAllAsync(`ALTER TABLE tasks ADD COLUMN startTime TEXT`);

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
};

export const getTaskByDays = async (props: TaskByDatesProp) => {
  const {dates=[], db} = props;
  const taskByDates = [];

  for (let i=0; i<dates.length; i++) {
    const thisDay = format(new Date(dates[i]), 'eee');

    // console.log('thisDay');
    // console.log(thisDay);

    // const tasksByDate = await db.getAllAsync('SELECT * FROM tasks');
    // console.log('all records');
    // console.log(tasksByDate);

    const tasksByDate = await db.getAllAsync('SELECT * FROM tasks WHERE day=?', [thisDay]);

    // console.log('tasksByDate');
    // console.log(tasksByDate);

    taskByDates.push({
      date: dates[i],
      tasks: tasksByDate
    });
  }

  return taskByDates;
};

export const addTaskToDb = async (db: SQLiteDatabase, task: TaskProp) => {

  const insertedTask = await db.runAsync(`INSERT INTO tasks (
      id,
      day,
      date,
      startTime,
      duration,
      status,
      title,
      description
    )
    VALUES
    (?,?,?,?,?,?,?,?)
  `,
    [
      task.id,
      task.day,
      format(new Date(), 'yyyy-mm-dd'),
      task.startTime,
      task.duration,
      task.status,
      task.title,
      task.description
    ]
  );

  return insertedTask;
}