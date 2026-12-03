import {globalStyles} from "@/styles/globalStyles";
import {Pressable, ScrollView, Text, View} from "react-native";
import {dataTablesStyles} from "@/styles/dataTablesStyles";
import {Button, DataTable, Dialog, Divider, IconButton, Menu, Portal, TextInput} from "react-native-paper";
import {getMonth} from "date-fns/getMonth";
import {getWeekOfMonth} from "date-fns/getWeekOfMonth";
import {getDay} from "date-fns/getDay";
import {format} from "date-fns/format";
import {DayOfWeekProp} from "@/db/schemas/dayOfWeekProp";
import {setDay} from "date-fns/setDay";
import {FormInput, PlusCircle, Save, X} from "lucide-react-native";
import {useState} from "react";
import {TTDialog} from "@/components/dialog/TTDialog";
import {TTButton} from "@/components/TTButton";
import {TTDialogActions} from "@/components/dialog/TTDialogActions";
import {TTDialogContent} from "@/components/dialog/TTDialogContent";
import {Dropdown} from "react-native-paper-dropdown";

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
]

export const WeeklyView = () => {
  const [showPeriod, setShowPeriod] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [newTask, setNewTask] = useState({status: STATUS[0].value});

  const today = new Date();
  const month = getMonth(today);
  const week = getWeekOfMonth(today);
  const day = getDay(today);

  const days = [];

  for (let i=0; i<7; i++ ) {
    const dayOfWeek: DayOfWeekProp = {
      dayOfWeekNo: i,
      dayOfWeekStr: format(setDay(new Date(), i), 'EEE'),
      tasks: []
    }
    days.push(dayOfWeek)
  }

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
                  paddingVertical: 10,
                  paddingHorizontal: 10,
                  gap: 5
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
                  <PlusCircle/>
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

            {/*  <Menu*/}
            {/*    visible={showStatusMenu}*/}
            {/*    anchor={*/}
            {/*      <Button*/}
            {/*        mode="outlined"*/}
            {/*        onPress={() => onShowStatusHandler()}*/}
            {/*        onBlur={() => setShowStatusMenu(false)}*/}
            {/*        style={{*/}
            {/*          borderRadius: 0*/}
            {/*        }}*/}
            {/*      >Status</Button>*/}
            {/*    }*/}
            {/*  >*/}
            {/*    {*/}
            {/*      STATUS.map((status, idx) => {*/}
            {/*        return (*/}
            {/*          <Menu.Item*/}
            {/*            key={idx}*/}
            {/*            title={status.label}*/}
            {/*          />*/}
            {/*        );*/}
            {/*      })*/}

            {/*    }*/}
            {/*  </Menu>*/}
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