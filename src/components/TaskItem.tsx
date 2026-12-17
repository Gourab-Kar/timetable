import {Text, View} from "react-native";

export const TaskItem = (props) => {
  const {task} = props;
  const {duration, title} = task;

  const height = ((15 * 100) / duration);
  console.log("duration: ", duration);
  console.log("height: ");
  console.log(height);

  return (
    <View style={{
      borderStyle: 'solid',
      borderWidth: 1,
      borderRadius: 4,
      backgroundColor: '#e5e5e5',
      padding: 5,
      flexGrow: 1,
      marginVertical: 5,
      width: '50%',
      justifyContent: 'center',
      alignItems: 'center',
      height
    }}>
      <Text>{title}</Text>
  </View>
)
}