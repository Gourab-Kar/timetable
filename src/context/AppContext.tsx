import {createContext, ReactNode, useState} from "react";

export interface AppContextProp {
  children?: ReactNode
}

export const AppContext = createContext({});

export const AppProvider = (props: AppContextProp) => {
  const {children} = props;

  const [selectedDate, setSelectedDate] = useState(new Date());

  const value = {
    selectedDate,
    setSelectedDate
  };

  return (
    <AppContext value={value}>
      {children}
    </AppContext>
  )
}