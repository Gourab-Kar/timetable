import {Dialog, Divider, Portal} from "react-native-paper";
import {ReactNode} from "react";
import {Modal, Text, View} from "react-native";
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
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <Portal.Host>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 }}
          >
            <View style={{
              backgroundColor: 'white',
              borderRadius: 2,
              maxHeight: '90%',
              overflow: 'hidden'
            }}>
              <Dialog.Title>{title}</Dialog.Title>
              <Divider />

              <ScrollView
                contentContainerStyle={{ padding: 0 }}
                keyboardShouldPersistTaps="handled"
              >
                  {children}
                </ScrollView>
            </View>
          </KeyboardAvoidingView>
        </Portal.Host>
      </Modal>
    </Portal>
  )
}