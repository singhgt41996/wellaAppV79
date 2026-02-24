import React, {useEffect, useState} from 'react';
import {
  View,
  TextInput,
  StatusBar,
  Keyboard,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {styles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import Images from '../../../../assets';
import {IOTPProps} from './types';
import CustomButton from '../../../../component/button';
import {useDispatch, useSelector} from 'react-redux';
import {login} from '../../slice/index.slice';
import * as yup from 'yup';
import {Formik} from 'formik';
import {userOtp} from '../../slice/auth.thunk';
import {AppDispatch} from '../../../../redux-store';
import {sendEntollmentOtp} from '../../../app-module/enrollment-module/slice/enrollment.thunk';
import Text from '../../../../component/text';
import DeviceInfo from 'react-native-device-info';
import {analyticsService} from '../../../../hooks/track-screen';
import {useOnboardingTheme} from '../../../../constants';

const validationSchema = yup.object().shape({
  otp: yup
    .string()
    .required('Please enter valid OTP')
    .min(6, 'Please enter valid OTP'),
});

const Otp: React.FC<IOTPProps> = ({navigation, route}) => {
  const theme = useOnboardingTheme();
  const routesData: any = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const fcm = useSelector((state: any) => state.AuthSlice.fcm);
  const needsSchemaSelection = useSelector(
    (state: any) => state.AuthSlice.needsSchemaSelection,
  );
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isResendEnabled, setIsResendEnabled] = useState<boolean>(false);

  useEffect(() => {
    console.log('routesData', routesData);
  }, []);

  useEffect(() => {
    if (timeLeft === 0) {
      setIsResendEnabled(true);
      return;
    }

    const intervalId = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, [timeLeft]);

  const handleSubmit = async (value: any) => {
    let payload = {
      program_id: 1,
      user_id: routesData.user_id,
      otp: value.otp,
      fcm_token: fcm,
      self_enrollment_flag: 1,
      // app_version: "",

      // app_version: await this.appVersion.getVersionNumber(),
      app_version: await DeviceInfo.getVersion(),
      app_version1: parseFloat(await DeviceInfo.getVersion()),
    };
    console.log(payload);
    const res = await dispatch(userOtp(payload));

    // Set user ID for analytics when user successfully logs in
    if (
      res?.payload?.is_terms_accept == 1 &&
      res?.payload?.access_token &&
      routesData?.mobile_no
    ) {
      await analyticsService.setUserId(routesData.mobile_no);
    }

    Keyboard.dismiss();
    if (res?.payload) {
      // Check if terms are already accepted
      if (res?.payload?.is_terms_accept == 1) {
        // Terms already accepted - check if user needs to select schema
        if (needsSchemaSelection) {
          console.log(
            '📋 Terms already accepted - showing SchemaSelector for SR with multiple schemas',
          );
          navigation.navigate('SchemaSelector');
        } else {
          // Single schema or public-only user - navigate to dashboard
          // Token will be set by Redux, which triggers navigation
          console.log('✅ Terms already accepted - navigating to dashboard');
        }
      } else {
        // Terms not accepted - navigate to Terms screen
        navigation.navigate('Terms', {...res?.payload});
      }
    }
  };

  // Format time in MM:SS
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(
      2,
      '0',
    )}`;
  };

  // Handle resend OTP
  const handleResendOtp = async () => {
    if (isResendEnabled) {
      const payload = {
        PHNO: routesData?.mobile_no,
      };
      const res = await dispatch(sendEntollmentOtp(payload));
      console.log('resendotp:::', res.payload.data);
      console.log('OTP Resent');
      setTimeLeft(30);
      setIsResendEnabled(false);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      {/* <ScrollView style={{ flex: 1, backgroundColor: 'blue', }} contentContainerStyle={{ flex: 1, backgroundColor: 'black' }} >
                <View style={{ height: 100, width: 100, backgroundColor: 'gray' }} />
            </ScrollView> */}
      <StatusBar
        backgroundColor={theme.statusBarDark}
        barStyle={theme.statusBarStyleDark}
      />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        enabled={Platform.OS === 'ios'}>
        <View style={styles.top_wrapper}>
          <Images.Svg.Verify />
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
            touched,
          }) => (
            <View style={styles.bottom_wrapper}>
              <Text style={styles.heading}>Verification.</Text>
              <Text style={styles.info_text}>
                Enter the 6 digits OTP sent to +91 {routesData?.mobile_no}
              </Text>
              <View style={styles.input_wrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="number-pad"
                  onChangeText={handleChange('otp')}
                  onBlur={handleBlur('otp')}
                  value={values.otp}
                  maxLength={6}
                  allowFontScaling={false}
                />
              </View>

              {touched.otp && errors.otp ? (
                <Text style={styles.errorText}>{errors.otp}</Text>
              ) : null}
              <View style={styles.button_wrapper}>
                <CustomButton
                  title="Submit"
                  onPress={handleSubmit}
                  buttonStyle={styles.customButton}
                  textStyle={styles.customButtonText}
                />
              </View>
              <View style={styles.resendWrapper}>
                <Text style={styles.timerText}>
                  {isResendEnabled
                    ? 'If you didn’t receive a code or it’s expired,'
                    : `Your code will expire in ${formatTime(timeLeft)} sec`}
                </Text>
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleResendOtp}
                  disabled={!isResendEnabled}>
                  <Text style={styles.buttonText}>Resend OTP</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Otp;
