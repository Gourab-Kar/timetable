import {Dialog, Divider} from "react-native-paper";
import {ReactNode} from "react";

export interface TTDialogProp {
  title?: String,
  open?: Boolean,
  onClose?: () => void,
  children?: ReactNode
}


export const TTDialog = (props: TTDialogProp) => {
  const { title='', open=false, onClose, children }: TTDialogProp = props;

  return (
    <Dialog
      visible={open}
      onDismiss={onClose}
      style={{
        borderRadius: 4
      }}
    >
      <Dialog.Title>Task</Dialog.Title>
      <Divider />

      {children}
    </Dialog>
  )
}