import {Text, View, Pressable, useWindowDimensions} from "react-native";
import {Heading2, PlusCircle} from "lucide-react-native";
import {globalStyles} from "@/styles/globalStyles";
import {DayOfWeekProp} from "@/db/schemas/dayOfWeekProp";
import {Divider} from "react-native-paper";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {TaskItem} from "@/components/TaskItem";

interface DayColumnProp {
  day?: DayOfWeekProp;
  openAddTaskHandler: (day)=>void;
}

export const DayColumn = (props: DayColumnProp) => {

  const {day,openAddTaskHandler} = props;

  const {tasks,dayOfWeekStr} = day;

  // console.log("tasks at the day column");
  // console.log(tasks)

  // temp
  const { height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  console.log('nothing is loading');
  console.log("windowHeight: ", windowHeight);
  console.log("insets: ", insets);

  return (
    <View style={{flex: 1, alignItems: 'center'}}>
      <Text accessibilityRole={"header"} style={globalStyles.h4}>{dayOfWeekStr}</Text>
      <Divider style={{ alignSelf: 'stretch' , marginVertical: 10}} />
      {
        tasks?.map((task, idx) => {

          return (
            <TaskItem key={idx} task={task} />
          )
        })
      }
      <Pressable onPress={() => openAddTaskHandler(day)}>
        <PlusCircle style={{color: '#444'}}/>
      </Pressable>
    </View>
  )
}