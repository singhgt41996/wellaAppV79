import {
  Keyboard,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../component/header';
import styles from './styles';
import CustomButton from '../../../../component/button';
import {IPasswordOtp} from './types';
import Text from '../../../../component/text';
import {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../redux-store';
import {userPasswordResetOtp} from '../../slice/auth.thunk';
import {sendEntollmentOtp} from '../../../app-module/enrollment-module/slice/enrollment.thunk';

const PasswordOtp: React.FC<IPasswordOtp> = ({navigation, route}) => {
  const routeData: any = route.params;
  const inputRef = useRef<TextInput | null>(null);
  const [otp, setOtp] = useState('');
  const [submmited, setSubmitted] = useState<boolean>(false);
  const fcm = useSelector((state: any) => state.AuthSlice.fcm);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    console.log('routeData:::', routeData);
    setTimeout(() => {
      inputRef?.current?.focus();
    }, 500);
  }, []);

  const handleChageInput = (value: any) => {
    console.log(value);
    setOtp(value);
  };

  const onSubmit = async () => {
    setSubmitted(true);
    if (otp.length != 6) {
      return;
    }
    let payload = {
      program_id: 1,
      user_id: routeData.user_id,
      otp: otp,
      fcm_token: fcm,
      self_enrollment_flag: 1,
      app_version: '',
    };
    const res = await dispatch(userPasswordResetOtp(payload));
    console.log(res);
    if (res?.payload?.mobile) {
      navigation.navigate('NewPassword', {...routeData});
    }
  };

  const InputClick = () => {
    if (!Keyboard.isVisible()) {
      inputRef?.current?.blur();
      setTimeout(() => {
        inputRef?.current?.focus();
      }, 200);
    }
  };

  const handleResendOtp = async () => {
    const payload = {
      PHNO: routeData?.mobile_no,
    };
    const res = await dispatch(sendEntollmentOtp(payload));
    console.log('resendotp:::', res?.payload?.data);
  };
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="" isWhite={true} />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.pageView}>
          <View>
            <Text style={styles.title}>Check your</Text>
            <Text style={styles.infoText}>
              We sent a 6 digit code that mentioned in the Mobile number
            </Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="OTP"
                style={styles.input}
                allowFontScaling={false}
                ref={inputRef}
                onChangeText={handleChageInput}
                maxLength={6}
                keyboardType="number-pad"
              />
              <View style={styles.otpDisplayWrapper}>
                <TouchableOpacity
                  style={
                    otp?.length == 0 ? styles.selectedOtpBox : styles.otpBox
                  }
                  onPress={InputClick}>
                  <Text style={styles.otpText}>{otp[0] ? otp[0] : ''}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    otp?.length == 1 ? styles.selectedOtpBox : styles.otpBox
                  }
                  onPress={InputClick}>
                  <Text style={styles.otpText}>{otp[1] ? otp[1] : ''}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    otp?.length == 2 ? styles.selectedOtpBox : styles.otpBox
                  }
                  onPress={InputClick}>
                  <Text style={styles.otpText}>{otp[2] ? otp[2] : ''}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    otp?.length == 3 ? styles.selectedOtpBox : styles.otpBox
                  }
                  onPress={InputClick}>
                  <Text style={styles.otpText}>{otp[3] ? otp[3] : ''}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    otp?.length == 4 ? styles.selectedOtpBox : styles.otpBox
                  }
                  onPress={InputClick}>
                  <Text style={styles.otpText}>{otp[4] ? otp[4] : ''}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    otp?.length >= 5 ? styles.selectedOtpBox : styles.otpBox
                  }
                  onPress={InputClick}>
                  <Text style={styles.otpText}>{otp[5] ? otp[5] : ''}</Text>
                </TouchableOpacity>
              </View>
              {submmited && otp?.length != 6 && (
                <View style={styles.errorWrapper}>
                  <Text style={styles.eroorText}>Please enter valid OTP</Text>
                </View>
              )}
            </View>

            <CustomButton
              title="Verify Code"
              onPress={onSubmit}
              buttonStyle={styles.buttonWrapper}
              textStyle={styles.buttonText}
            />

            <View style={styles.resendWrapper}>
              <Text style={styles.resendText}>Haven’t got the code?</Text>
              <TouchableOpacity
                style={styles.resendBtn}
                onPress={handleResendOtp}>
                <Text style={styles.resendBtnText}>Resend Code</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PasswordOtp;
