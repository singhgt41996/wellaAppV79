import React, {useState} from 'react';
import {
  View,
  ScrollView,
  Modal,
  Pressable,
  Alert,
  TextInput,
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
import Images from '../../../../../assets';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {verifyEnrollmentOtp} from '../../slice/enrollment.thunk';

import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

// Define validation schema using Yup
const validationSchema = yup.object().shape({
  otp: yup.string().required('OTP is required'),
});

const MobileModel: React.FC<ModalProps> = ({
  modalVisible,
  onCloseModal,
  modalProps,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const handleSubmit = async (value: any) => {
    Keyboard.dismiss();
    const payload = {
      to: modalProps.PHNO,
      program_id: 1,
      otp: value.otp,
    };
    console.log('═══════════════════════════════════');
    console.log('📱 MOBILE OTP SUBMISSION');
    console.log('═══════════════════════════════════');
    console.log('Payload:', payload);
    console.log('modalProps.PHNO:', modalProps.PHNO);
    console.log('OTP Code:', value.otp);
    console.log('═══════════════════════════════════');
    const res: any = await dispatch(verifyEnrollmentOtp(payload));
    console.log('═══════════════════════════════════');
    console.log('📱 MOBILE OTP RESPONSE:', res.payload);
    console.log('═══════════════════════════════════');
    if (res.payload.data) {
      console.log('✅ Mobile OTP Verified Successfully');
      closeModel('success');
    } else {
      console.log('❌ Mobile OTP Verification Failed:', res.payload);
    }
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
                <View style={styles.closeButtonWrapper}>
                  <Pressable style={styles.closeBtn} onPress={closeModel}>
                    <Images.Svg.CloseCircle />
                  </Pressable>
                </View>

                <Formik
                  initialValues={{
                    otp: '',
                  }}
                  onSubmit={e => handleSubmit(e)}
                  validationSchema={validationSchema}>
                  {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    errors,
                  }) => (
                    <View>
                      <View style={styles.headingWrapper}>
                        <Text style={styles.heading}>OTP Verification</Text>
                        <Text style={styles.info_text}>
                          To Verify your mobile number, submit the 6 digits OTP
                          sent to your given mobile number
                        </Text>
                      </View>
                      <View style={styles.inputWrapper}>
                        <TextInput
                          onChangeText={handleChange('otp')}
                          onBlur={handleBlur('otp')}
                          value={values.otp}
                          keyboardType="numeric"
                          style={styles.input}
                          maxLength={6}
                          allowFontScaling={false}
                        />
                        {errors.otp && (
                          <Text style={styles.error}>{errors.otp}</Text>
                        )}
                      </View>

                      <View style={styles.buttonWrapper}>
                        <CustomButton
                          title="Submit"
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

export default MobileModel;
