import {Pressable, Text, View} from "react-native";
import DateTimePicker, { useDefaultStyles } from 'react-native-ui-datepicker';
import {TextInput} from "react-native-paper";
import {TTDialog} from "@/components/dialog/TTDialog";
import {useContext, useState} from "react";
import {format} from "date-fns/format";
import {AppContext} from "@/context/AppContext";

export const DateSelector = () => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(() => new Date());

  const defaultStyles = useDefaultStyles('light');
  const appContext = useContext(AppContext);

  const {setSelectedDate} = appContext;

  const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const handleModalVisibility = () => {
    setShowDatePicker(true);
  }

  const onDateSelectHandle = (dateProp) => {
    setDate(dateProp.date);
    setSelectedDate(dateProp.date);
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

      <TTDialog title={'Date'} open={showDatePicker} dismissable={true} onClose={() => setShowDatePicker(false)}>
        <Pressable onPress={e => e.stopPropagation()}>
          <DateTimePicker
            date={new Date()}
            mode="single"
            onChange={onDateSelectHandle}

            styles={{
              ...defaultStyles,
              button_next_image: { tintColor: '#111111' },
              button_prev_image: { tintColor: '#111111' },
            }}
          />
        </Pressable>
      </TTDialog>

    </View>
  )
}