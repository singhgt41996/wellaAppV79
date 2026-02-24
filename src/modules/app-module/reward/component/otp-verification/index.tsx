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
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {verifyRewardOtp} from '../../slice/reward.thunk';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

// Define validation schema using Yup
const validationSchema = yup.object().shape({
  otp: yup.string().required('OTP is required'),
});

const OTPModel: React.FC<ModalProps> = ({
  modalVisible,
  onCloseModal,
  modalProps,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const handleSubmit = async (value: any) => {
    const payload = {
      mobile: modalProps.mobile,
      program_id: 1,
      otp: value.otp,
    };
    const res: any = await dispatch(verifyRewardOtp(payload));
    Keyboard.dismiss();
    console.log('WERTYHWERTGYH', res.payload.data);
    if (res.payload.data) {
      closeModel('success');
    }
  };
  const closeModel = (value?: any) => {
    onCloseModal(value);
    // if (value) onCloseModal(value)
    // else onCloseModal('close')
  };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        closeModel('close');
      }}>
      <KeyboardAwareScrollView
        style={{flex: 1}}
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{flexGrow: 1, justifyContent: 'flex-end'}}
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        extraScrollHeight={20}
        keyboardOpeningTime={0}>
        <View style={styles.modalAlign}>
          <View style={styles.modalContiner}>
            <View style={styles.modalView}>
              <View style={styles.closeButtonWrapper}>
                <Pressable
                  style={styles.closeBtn}
                  onPress={() => closeModel('close')}>
                  <Images.Svg.CloseCircle />
                </Pressable>
              </View>

              <Formik
                initialValues={{
                  otp: '',
                }}
                onSubmit={e => handleSubmit(e)}
                validationSchema={validationSchema}>
                {({handleChange, handleBlur, handleSubmit, values, errors}) => (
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
          </View>
        </View>
      </KeyboardAwareScrollView>
    </Modal>
  );
};

export default OTPModel;
