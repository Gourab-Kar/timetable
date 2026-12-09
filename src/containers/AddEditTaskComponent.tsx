import {TTDialog} from "@/components/dialog/TTDialog";
import {TTDialogContent} from "@/components/dialog/TTDialogContent";
import {Text, View} from "react-native";
import {TTDialogActions} from "@/components/dialog/TTDialogActions";
import {TTButton} from "@/components/TTButton";
import {useState} from "react";
import {getHoursList, getMinsList, STATUS} from "@/constants/constants";
import {Portal, TextInput} from "react-native-paper";
import {Dropdown} from "react-native-paper-dropdown";
import {DayOfWeekProp} from "@/db/schemas/dayOfWeekProp";
import {format} from "date-fns/format";
import {getHoursWithOptions} from "date-fns/fp/getHoursWithOptions";

export interface AddEditTaskProp {
  day: DayOfWeekProp
  task: TaskProp,
  mode: String,
  openDialog: Boolean
  onUpdate: () => void,
  onClose: () => void
}

export const AddEditTaskComponent = (props: AddEditTaskProp) => {

  const {task, onUpdate, mode, openDialog, onClose} = props;

  const hoursList = getHoursList();
  const minsList = getMinsList();

  const [newTask, setNewTask] = useState(task);
  const [selectedHour, setSelectedHour] = useState(hoursList[0]);
  const [selectedMin, setSelectedMin] = useState(minsList[0]);
  const [selectedDuration, setSelectedDuration] = useState(15);

  const onTaskTitleUpdate = (title) => {
    setNewTask({
      ...newTask,
      title
    })
  }

  let startTime = newTask.startTime;
  let startTimeArr = [];

  if (startTime && startTime.length > 0) {
    startTimeArr = startTime.split(':');
  } else {
    startTimeArr = ['00', '00'];
  }

  let duration = newTask.duration || '00';

  const onStartTimeChangeHandler = (unit, time) => {
    switch (unit) {
      case 'hours': {
        startTimeArr[0] = time;
        setSelectedHour(time);
        break;
      }
      case 'mins': {
        startTimeArr[1] = time;
        setSelectedMin(time);
        break;
      }
    }

    setNewTask({
      ...newTask,
      startTime: startTimeArr.join(':')
    });
  }

  const onDurationChangeHandler = () => {

  }

  const onSelectStatusHandler = () => {

  }

  return (
    <TTDialog title={`New task for ${task.day}`} open={openDialog} onClose={onClose}>

      <TTDialogContent>
        <View>
          <TextInput
            dense={true}
            label={"Title"}
            value={newTask.title}
            onChangeText={onTaskTitleUpdate}
          />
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
              <View style={{width: 50}}>
                <Dropdown
                  label={'HH'}
                  options={hoursList}
                  onSelect={(time) => onStartTimeChangeHandler('hours', time)}
                  mode={'outlined'}
                  value={selectedHour}
                  menuDownIcon={<></>}
                  menuUpIcon={<></>}
                  hideMenuHeader={true}
                />

              </View>

              <View style={{width: 50}}>
                <Dropdown
                  label={'mm'}
                  options={minsList}
                  onSelect={(time) => onStartTimeChangeHandler('mins', time)}
                  mode={'outlined'}
                  value={selectedMin}
                  menuDownIcon={<></>}
                  menuUpIcon={<></>}
                  hideMenuHeader={true}
                />
              </View>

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
                keyboardType={'number-pad'}
                label={'mm'}
                value={selectedDuration}
                onChangeText={(text) => setSelectedDuration(text)}
                style={{
                  width: 60
                }}
              />
            </View>
          </View>

        </View>

        {
          mode === 'edit' &&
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
        }

        <View>
          <TextInput multiline={true} numberOfLines={5} label={'Description'}/>
        </View>
      </TTDialogContent>

      <TTDialogActions>
        <TTButton variant="contained">Add</TTButton>
        <TTButton variant="outlined" onPress={onClose}>Cancel</TTButton>
      </TTDialogActions>
    </TTDialog>
  )
}