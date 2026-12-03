import {ReactNode} from "react";
import {View} from "react-native";
import DialogActions from "react-native-paper/src/components/Dialog/DialogActions";

export interface TTDialogActionsProp {
  children?: ReactNode
}

export const TTDialogActions = (props: TTDialogActionsProp) => {
  const {children}: TTDialogActionsProp = props

  return (
    <DialogActions>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: 5
        }}>
        {children}
      </View>
    </DialogActions>
  )
}