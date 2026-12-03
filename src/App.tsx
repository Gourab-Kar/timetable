import {registerRootComponent} from "expo";
import {SQLiteProvider} from "expo-sqlite";
import {initDb} from "@/db/db";
import {PaperProvider, MD3LightTheme} from "react-native-paper";
import {WeeklyView} from "@/features/WeeklyView";
import {AppHeader} from "@/features/AppHeader";
import {DateSelector} from "@/features/DateSelector";
import {AppProvider} from "@/context/AppContext";

function App () {
  return (
    <SQLiteProvider
      databaseName={'timetable.db'}
      onInit={initDb}
    >
      <PaperProvider theme={MD3LightTheme}>
        <AppProvider>
          <AppHeader />
          <DateSelector/>
          <WeeklyView />
        </AppProvider>
      </PaperProvider>
    </SQLiteProvider>
  )
}

registerRootComponent(App);