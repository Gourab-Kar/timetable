import {Dialog, Divider, Portal} from "react-native-paper";
import {ReactNode} from "react";
import {View} from "react-native";

export interface TTDialogProp {
  title?: String,
  open?: Boolean,
  dismissable?: Boolean,
  onClose?: () => void,
  children?: ReactNode
}


export const TTDialog = (props: TTDialogProp) => {
  const { title='', open=false, dismissable=false, onClose, children }: TTDialogProp = props;

  return (
    <Portal>
      <Dialog
        visible={open}
        onDismiss={onClose}
        dismissable={dismissable}
        style={{
          borderRadius: 4,
          alignSelf: 'center', // Centers horizontally on Web & Mobile
          width: '90%',
          // backgroundColor: '#fff',
        }}
      >
        <Dialog.Title>{title}</Dialog.Title>
        <Divider />

        {children}
      </Dialog>
    </Portal>
  )
}