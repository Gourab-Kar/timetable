import {registerRootComponent} from "expo";
import {SQLiteProvider} from "expo-sqlite";
import {initDb} from "@/db/db";
import {PaperProvider, MD3LightTheme} from "react-native-paper";
import {WeeklyView} from "@/features/WeeklyView";
import {AppHeader} from "@/features/AppHeader";
import {DateSelector} from "@/features/DateSelector";

function App () {
  return (
    <SQLiteProvider
      databaseName={'timetable.db'}
      onInit={initDb}
    >
      <PaperProvider theme={MD3LightTheme}>
        <AppHeader />
        <DateSelector/>
        <WeeklyView />
      </PaperProvider>
    </SQLiteProvider>
  )
}

registerRootComponent(App);