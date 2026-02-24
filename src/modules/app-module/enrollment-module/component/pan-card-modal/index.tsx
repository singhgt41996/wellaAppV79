import React, {useState} from 'react';
import {
  View,
  ScrollView,
  Modal,
  Pressable,
  Alert,
  StyleSheet,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {ModalProps} from './types';
import {getStyles} from './styles';
import {Formik} from 'formik';
import * as yup from 'yup';
import CustomInput from '../../../../../component/input';
import CustomButton from '../../../../../component/button';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

// Define validation schema using Yup
const validationSchema = yup.object().shape({
  name_as_par_pan: yup.string(), //.required('Salon Code is required'),
  pan_number: yup.string(), //.required('Salon Name is required'),
  status: yup.string(), //.required('Pin Code is required'),
});

const PanCardModal: React.FC<ModalProps> = ({
  modalVisible,
  onCloseModal,
  modalProps,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const handleSubmit = (value: any) => {
    Keyboard.dismiss();
    closeModel('success');
  };
  const closeModel = (value?: any) => {
    let data = value ? value : 'close';
    Keyboard.dismiss();
    onCloseModal(data);
    // if (value) onCloseModal(value)
    // else onCloseModal('close')
  };
  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => closeModel()}>
        <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Pressable style={styles.modalAlign} onPress={() => closeModel()}>
            <Pressable
              style={styles.modalContiner}
              onPress={e => e.stopPropagation()}>
              <View style={styles.modalView}>
                <View>
                  <Text style={styles.heading}>Pan Verification</Text>
                </View>
                <Formik
                  initialValues={{
                    name_as_par_pan: modalProps.pan_card_name,
                    pan_number: modalProps.pan_card_no,
                    status: modalProps.pan_card_status,
                  }}
                  onSubmit={handleSubmit}
                  validationSchema={validationSchema}>
                  {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    errors,
                  }) => (
                    <View>
                      <CustomInput
                        placeholder="Name as per Pan "
                        onChangeText={handleChange('name_as_par_pan')}
                        onBlur={handleBlur('name_as_par_pan')}
                        value={values.name_as_par_pan}
                        keyboardType="default"
                        disable={true}
                      />
                      <CustomInput
                        placeholder="Pan Card number"
                        onChangeText={handleChange('pan_number')}
                        onBlur={handleBlur('pan_number')}
                        value={values.pan_number}
                        keyboardType="default"
                        disable={true}
                      />
                      <CustomInput
                        placeholder="Status"
                        onChangeText={handleChange('status')}
                        onBlur={handleBlur('status')}
                        value={values.status}
                        keyboardType="default"
                        disable={true}
                      />
                      <View style={styles.buttonWrapper}>
                        <CustomButton
                          title="Cancel"
                          textStyle={styles.cancelButtonText}
                          buttonStyle={styles.cancelButton}
                          onPress={closeModel}
                        />
                        <CustomButton
                          title="Verify"
                          textStyle={styles.customButtonText}
                          buttonStyle={styles.customButton}
                          onPress={() => handleSubmit()}
                        />
                      </View>
                    </View>
                  )}
                </Formik>
              </View>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

export default PanCardModal;
