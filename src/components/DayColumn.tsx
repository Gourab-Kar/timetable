import {Text, View, Pressable} from "react-native";
import {Heading2, PlusCircle} from "lucide-react-native";
import {globalStyles} from "@/styles/globalStyles";
import {DayOfWeekProp} from "@/db/schemas/dayOfWeekProp";
import {Divider} from "react-native-paper";

interface DayColumnProp {
  day?: DayOfWeekProp;
  openAddTaskHandler: (day)=>void;
}

export const DayColumn = (props: DayColumnProp) => {

  const {day,openAddTaskHandler} = props;

  const {tasks,dayOfWeekStr} = day;

  return (
    <View style={{flex: 1, alignItems: 'center'}}>
      <Text accessibilityRole={"header"} style={globalStyles.h4}>{dayOfWeekStr}</Text>
      <Divider style={{ alignSelf: 'stretch' , marginVertical: 10}} />
      {
        tasks?.map((task, idx) => {

          return <Text>WIP</Text>
        })
      }
      <Pressable onPress={() => openAddTaskHandler(day)}>
        <PlusCircle style={{color: '#444'}}/>
      </Pressable>
    </View>
  )
}