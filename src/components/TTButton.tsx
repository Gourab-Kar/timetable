import {Button} from "react-native-paper";
import {ReactNode} from "react";

export interface TTButtonProp {
  variant?: String,
  onPress?: () => void,
  children?: ReactNode
}

export const TTButton = (props: TTButtonProp) => {
  const {variant, children, onPress}: TTButtonProp = props;

  return (
    <Button
      mode={variant}
      style={{
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center'
      }}
      onPress={onPress}
    >
      {children}
    </Button>
  )
}