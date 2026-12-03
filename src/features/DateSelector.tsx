import {Pressable, Text, View} from "react-native";
import DateTimePicker, { useDefaultStyles } from 'react-native-ui-datepicker';
import {TTButton} from "@/components/TTButton";
import {TextInput} from "react-native-paper";
import {TTDialog} from "@/components/dialog/TTDialog";
import {useState} from "react";
import {format} from "date-fns/format";

export const DateSelector = () => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(new Date());

  const defaultStyles = useDefaultStyles('light');

  const handleModalVisibility = () => {
    setShowDatePicker(true);
  }

  const onDateSelectHandle = (dateProp) => {
    setDate(dateProp.date);
    setShowDatePicker(false);
  }

  return (
    <View>
      <Pressable
        onPress={handleModalVisibility}
      >
        <View style={{flexDirection: 'row'}}>
          <TextInput
            style={{background: 'white', width: 150}}
            contentStyle={{ backgroundColor: 'white' }}
            value={format(date, 'dd MMM yyyy')}
            disabled
          />
        </View>
      </Pressable>

      <TTDialog title={'Date'} open={showDatePicker} dismissable={true}>
        <DateTimePicker
          date={new Date()}
          mode="single"
          onChange={onDateSelectHandle}
          dismissable={true}
          onDismiss={() => setShowDatePicker(false)}
          styles={{
            ...defaultStyles,
            button_next_image: { tintColor: '#111111' },
            button_prev_image: { tintColor: '#111111' },
          }}
        />
      </TTDialog>

    </View>
  )
}