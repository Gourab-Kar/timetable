import {globalStyles} from "@/styles/globalStyles";
import {Pressable, ScrollView, Text, View} from "react-native";
import {dataTablesStyles} from "@/styles/dataTablesStyles";
import {DataTable, Portal, TextInput} from "react-native-paper";
import {getDay} from "date-fns/getDay";
import {format} from "date-fns/format";
import {setDay} from "date-fns/setDay";
import {PlusCircle} from "lucide-react-native";
import {useCallback, useContext, useEffect, useMemo, useState} from "react";
import {TTDialog} from "@/components/dialog/TTDialog";
import {TTButton} from "@/components/TTButton";
import {TTDialogActions} from "@/components/dialog/TTDialogActions";
import {TTDialogContent} from "@/components/dialog/TTDialogContent";
import {Dropdown} from "react-native-paper-dropdown";
import {AppContext} from "@/context/AppContext";
import {subDays} from "date-fns/subDays";
import {addDays} from "date-fns/addDays";
import {getTaskByDates} from "@/db/db";
import {useSQLiteContext} from "expo-sqlite";

const STATUS = [
  {
    id: 'ns',
    value: 'ns',
    label: 'NOT STARTED'
  },
  {
    id: 'completed',
    value: 'completed',
    label: 'COMPLETED'
  },
  {
    id: 'wip',
    value: 'wip',
    label: 'WIP'
  },
  {
    id: 'delayed',
    value: 'delayed',
    label: 'DELAYED'
  },
  {
    id: 'deferred',
    value: 'deferred',
    label: 'DEFERRED'
  }
];

const getMonthOfDate = (date) => {
  const month = format(date, 'MM');
  return month;
}

const buildWeekDates = (date) => {
  const day = getDay(date);

  const weekDates = [];

  for (let i=day; i>=0; i--) {
    const prevDate = subDays(date, i);
    const prevDateFormatted = format(prevDate, 'yyyy-MM-dd');

    weekDates.push(prevDateFormatted);
  }

  for (let i=1; i<7-day; i++) {
    const nextDay = addDays(date, i);
    const nextDateFormatted = format(nextDay, 'yyyy-MM-dd');

    weekDates.push(nextDateFormatted);
  }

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

  const [showPeriod, setShowPeriod] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [tasksOfWeek, setTasksOfWeek] = useState([]);

  const [newTask, setNewTask] = useState({status: STATUS[0].value});

  const fetchDataFromDb = useCallback(async () => {
    const tasks = await getTaskByDates({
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
  )

  const days = tasksOfWeek.map((day, idx) => {
    return {
      ...day,
      dayOfWeekStr: format(setDay(new Date(day.date), idx), 'EEE')
    }
  });

  days.map(day => {
    // console.log(day);
  });

  const addTaskHandler = () => {
    console.log('Going to show the modal');
    setShowPeriod(true);
  }

  const closeTaskHandler = () => {
    setShowPeriod(false);
  }

  const onTaskTitleUpdate = (title) => {
    setNewTask({
      ...newTask,
      title
    })
  }

  const onShowStatusHandler = () => {
    setShowStatusMenu(!showStatusMenu);
  }

  const onSelectStatusHandler = (statusProp) => {
    console.log(statusProp);

    setNewTask({
      ...newTask,
      status: statusProp
    })
  }


  return (
    <View style={globalStyles.fullCenter}>
      <ScrollView style={dataTablesStyles.scrollView}>
        <DataTable>
          {
            days.map((day, idx) => (

              <View
                key={idx}
                style={{
                  display: 'flex',
                  flex: 1,
                  alignItems: 'center',
                  flexDirection: 'row',
                  paddingHorizontal: 0,
                  paddingVertical: 20,
                  gap: 5,
                  borderBottomWidth: 1,
                  borderBottomColor: '#c8c8c8'
                }}
              >
                <View>
                  <Text>{day.dayOfWeekStr}</Text>
                </View>
                {
                  day.tasks && day.tasks.map(task =>
                    <View style={{alignSelf: 'stretch'}}>
                      <Text>{task.title}</Text>
                    </View>
                  )
                }
                <Pressable onPress={addTaskHandler}>
                  <PlusCircle style={{color: '#444'}}/>
                </Pressable>
              </View>
            ))
          }
        </DataTable>
      </ScrollView>

      <Portal>
        <TTDialog title={'Task'} open={showPeriod} onClose={closeTaskHandler}>

          <TTDialogContent>
            <View>
              <TextInput dense={true} label={"Title"}/>
            </View>

            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View>
                <View>
                  <Text style={{color: '#ccc'}}>Start Time</Text>
                </View>

                <View style={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 5
                }}>
                  <TextInput
                    label={'HH'}
                    style={{
                      width: 60
                    }}
                  />

                  <TextInput
                    label={'MM'}
                    style={{
                      width: 60
                    }}
                  />
                </View>
              </View>

              <View>
                <View>
                  <Text style={{color: '#ccc'}}>Duration</Text>
                </View>

                <View style={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 5
                }}>
                  <TextInput
                    label={'MM'}
                    style={{
                      width: 60
                    }}
                  />
                </View>
              </View>

            </View>

            <View>
              <Dropdown
                label={'Status'}
                placeholder={"Select Status"}
                options={STATUS}
                onSelect={onSelectStatusHandler}
                mode={'outlined'}
                value={newTask.status}
                menuDownIcon={<></>}
                menuUpIcon={<></>}
                hideMenuHeader={true}
              />

            </View>

            <View>
              <TextInput multiline={true} numberOfLines={5} label={'Description'} />
            </View>
          </TTDialogContent>

          <TTDialogActions>
            <TTButton variant="contained">Add</TTButton>
            <TTButton variant="outlined" onPress={closeTaskHandler}>Cancel</TTButton>
          </TTDialogActions>
        </TTDialog>
      </Portal>
    </View>
  )
}