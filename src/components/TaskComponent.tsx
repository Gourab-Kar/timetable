import {StyleSheet, View} from "react-native";

const styles = StyleSheet.create({
  box: {
    width: 150,
    height: 150,
    borderWidth: 2,         // Required for the border to show
    borderColor: '#3b82f6', // Defaults to black if omitted
    borderRadius: 10,       // Optional: rounds the corners
  },
});

export const TaskComponent = (task: TaskProp) => {

  return (
    <View style={styles.box}>

    </View>
  )
}