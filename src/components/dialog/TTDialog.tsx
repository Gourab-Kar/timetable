import {Dialog, Divider, Portal} from "react-native-paper";
import {ReactNode} from "react";
import {Text, View} from "react-native";
import {globalStyles} from "@/styles/globalStyles";
import {KeyboardAvoidingView, ScrollView, Platform} from 'react-native';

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
              minHeight: '60%'
              // backgroundColor: '#fff',
            }}
          >
            <KeyboardAvoidingView
              keyboardVerticalOffset={0} // Adjust if you have a top header
              // keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0} // Adjust if you have a top header
              style={{
                flex: 1,
                justifyContent: 'center', // Centers vertically with even top/bottom space
                marginTop: 0,
                paddingTop: 0,
              }}
              pointerEvents="box-none"
            >
              <ScrollView
                contentContainerStyle={globalStyles.scrollContainer}
                keyboardShouldPersistTaps="handled" // Allows tapping buttons/dropdowns without dismissing keyboard first
              >
                <Dialog.Title>{title}</Dialog.Title>
                <Divider />

                {children}
                <View>
                  <Text>Lorem Ipsum</Text>
                </View>
                <View>
                  <Text>Lorem Ipsum</Text>
                </View>
                <View>
                  <Text>Lorem Ipsum</Text>
                </View>
                <View>
                  <Text>Lorem Ipsum</Text>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </Dialog>
    </Portal>
  )
}