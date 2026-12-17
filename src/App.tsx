import {registerRootComponent} from "expo";
import {SQLiteProvider} from "expo-sqlite";
import {initDb} from "@/db/db";
import {PaperProvider, MD3LightTheme} from "react-native-paper";
import {WeeklyView} from "@/features/WeeklyView";
import {AppHeader} from "@/features/AppHeader";
import {DateSelector} from "@/features/DateSelector";
import {AppProvider} from "@/context/AppContext";
import {KeyboardAvoidingView, ScrollView, Platform, View, Text} from 'react-native';
import {globalStyles} from "@/styles/globalStyles";

function App () {
  return (
    <SQLiteProvider
      databaseName={'timetable.db'}
      onInit={initDb}
    >
      <PaperProvider theme={MD3LightTheme}>
        <AppProvider>
          <AppHeader />
          <KeyboardAvoidingView
            style={globalStyles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0} // Adjust if you have a top header
          >
            <ScrollView
              contentContainerStyle={globalStyles.scrollContainer}
              keyboardShouldPersistTaps="handled" // Allows tapping buttons/dropdowns without dismissing keyboard first
            >
              <View>
                <Text>Hello World!</Text>
              </View>

              {/*<DateSelector/>*/}
              {/*<WeeklyView />*/}
            </ScrollView>
          </KeyboardAvoidingView>
        </AppProvider>
      </PaperProvider>
    </SQLiteProvider>
  )
}

registerRootComponent(App);