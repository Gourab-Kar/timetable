import {globalStyles} from "@/styles/globalStyles";
import {Pressable, ScrollView, Text, View} from "react-native";
import {dataTablesStyles} from "@/styles/dataTablesStyles";
import {format} from "date-fns/format";
import {useCallback, useContext, useEffect, useMemo, useRef, useState} from "react";
import {AppContext} from "@/context/AppContext";
import {subDays} from "date-fns/subDays";
import {addDays} from "date-fns/addDays";
import {addTaskToDb, getTaskByDates, getTaskByDays} from "@/db/db";
import {useSQLiteContext} from "expo-sqlite";
import {DayColumn} from "@/components/DayColumn";
import {STATUS} from "@/constants/constants";
import {AddEditTaskComponent} from "@/containers/AddEditTaskComponent";

const getMonthOfDate = (date) => {
  const month = format(date, 'MM');
  return month;
}

const buildWeekDates = (date) => {
  const weekDates = [];

  const prevDate = subDays(date, 1);
  const prevDateFormatted = format(prevDate, 'yyyy-MM-dd');

  weekDates.push(prevDateFormatted);

  const currentDateFormatted = format(date, 'yyyy-MM-dd');
  weekDates.push(currentDateFormatted);

  const nextDay = addDays(date, 1);
  const nextDateFormatted = format(nextDay, 'yyyy-MM-dd');

  weekDates.push(nextDateFormatted);

  return weekDates;
}

const getMonthlyData = () => {

}

export const WeeklyView = () => {
  const db = useSQLiteContext();
  const appContext = useContext(AppContext);
  const {selectedDate} = appContext;

  const datesOfWeek = useMemo(() => {
    return buildWeekDates(selectedDate);
  }, [selectedDate]);
  // const tasksOfWeek =

  const [showAddEditTask, setShowAddEditTask] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [tasksOfWeek, setTasksOfWeek] = useState([]);
  const [selectedTask, setSelectedTask] = useState({
    id: 0,
    day: '',
    date: '',
    startTime: '',
    duration: 0, // minutes
    title: '',
    description: '',
    status: STATUS[0].value
  });

  const [mode, setMode] = useState('add');

  const fetchDataFromDb = useCallback(async () => {
    const tasks = await getTaskByDays({
      dates: datesOfWeek,
      db: db
    });

    setTasksOfWeek(tasks);
  }, []);

  useEffect(
    () => {
      fetchDataFromDb();
    },
    [datesOfWeek]
  );

  const days = tasksOfWeek.map((day, idx) => {
    return {
      ...day,
      dayOfWeekStr: format(new Date(day.date), 'EEE')
    }
  });

  const openAddTaskHandler = (day) => {

    setSelectedTask({
      ...selectedTask,
      day: day.dayOfWeekStr
    });

    setShowAddEditTask(true);
  };

  const onAddUpdateTask = async (updatedTask: TaskProp) => {

    try {
      await addTaskToDb(db, updatedTask);
      setShowAddEditTask(false);
    } catch (e) {
      console.log("An error occurred");
      console.error(e);
    } finally {
      fetchDataFromDb();
    }
  };


  const closeTaskHandler = () => {
    setShowAddEditTask(false);
  }

  const onTaskTitleUpdate = (title) => {
  }

  const onShowStatusHandler = () => {
    setShowStatusMenu(!showStatusMenu);
  }

  const onSelectStatusHandler = (statusProp) => {
    // console.log(statusProp);
    //
    // setNewTask({
    //   ...newTask,
    //   status: statusProp
    // })
  }


  return (
    <View style={globalStyles.fullCenter}>
      <ScrollView style={dataTablesStyles.scrollView}>
        <View style={{flexDirection: "row", marginVertical: 20}}>
          {
            days.map((day, dayIdx) => {
              return (
                <DayColumn
                  key={dayIdx}
                  openAddTaskHandler={() => openAddTaskHandler(day)}
                  day={day}
                />
              )
            })
          }
        </View>
      </ScrollView>

      {
        showAddEditTask &&
        <AddEditTaskComponent
          openDialog={showAddEditTask}
          task={selectedTask}
          mode={mode}
          onUpdate={onAddUpdateTask}
          onClose={closeTaskHandler}
        />
      }
    </View>
  )
}