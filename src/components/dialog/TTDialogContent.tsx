import {ReactNode} from "react";
import {Dialog} from "react-native-paper";

export interface TTDialogContentProp {
  children?: ReactNode
}

export const TTDialogContent = (props: TTDialogContentProp) => {

  const {children}: TTDialogContentProp = props;

  return (
    <Dialog.Content
      style={{
        display: 'flex',
        gap: 10,
        marginVertical: 10
      }}
    >
      {children}
    </Dialog.Content>
  )

}