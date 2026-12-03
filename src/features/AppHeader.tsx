import {Appbar, useTheme} from "react-native-paper";

export const AppHeader = () => {
  const theme = useTheme();

  return (
    <Appbar.Header
      mode={'center-aligned'}
      style={{
        backgroundColor: 'rebeccapurple'
      }}
    >
      <Appbar.Content title="Timetable" titleStyle={{ color: theme.colors.onPrimary }}/>
    </Appbar.Header>
  )
}