import {ScrollView, View} from "react-native";
import {Text} from "react-native";
import {registerRootComponent} from "expo";
import {SQLiteProvider} from "expo-sqlite";
import {initDb} from "@/db/db";
import {globalStyles} from "@/styles/globalStyles";
import {DataTable, PaperProvider} from "react-native-paper";
import {dataTablesStyles} from "@/styles/dataTablesStyles";
import {WeeklyView} from "@/features/WeeklyView";

function App () {
  return (
    <SQLiteProvider
      databaseName={'timetable.db'}
      onInit={initDb}
    >
      <PaperProvider>
        <WeeklyView />
      </PaperProvider>
    </SQLiteProvider>
  )
}

registerRootComponent(App);