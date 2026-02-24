import React, {useRef, useState} from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Keyboard,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {styles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import Images from '../../../../assets';
import {IPassword} from './types';
import CustomButton from '../../../../component/button';
import {useDispatch, useSelector} from 'react-redux';
import {screens} from '../../../../constants';
import {login} from '../../slice/index.slice';
import Text from '../../../../component/text';
import * as yup from 'yup';
import {Formik} from 'formik';
import {verifyPassword} from '../../slice/auth.thunk';
import {AppDispatch} from '../../../../redux-store';
import {sendEntollmentOtp} from '../../../app-module/enrollment-module/slice/enrollment.thunk';
import {analyticsService} from '../../../../hooks/track-screen';
import {useOnboardingTheme} from '../../../../constants';

const validationSchema = yup.object().shape({
  password: yup.string().required('Please enter password'), //.matches(/^(?=.*[!@#$%^&*(),.?":{}|<>])(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/, 'Invalid '),
});

const Password: React.FC<IPassword> = ({navigation, route}) => {
  const theme = useOnboardingTheme();
  const dispatch = useDispatch<AppDispatch>();
  const routerData: any = route.params;
  const fcm = useSelector((state: any) => state.AuthSlice.fcm);
  const [passwordHide, setPasswordHide] = useState(true);

  const handleSubmit = async (value: any) => {
    // const passwordRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;

    // // Example usage
    // const testPassword = value.password;
    // const isValid = passwordRegex.test(testPassword);
    // console.log(isValid)
    // return
    let payload = {
      password: value.password,
      mobile_no: routerData.mobile_no,
      fcm_token: fcm,
      app_version: '',
    };
    console.log(payload);
    const res = await dispatch(verifyPassword(payload));

    // Set user ID for analytics when user successfully logs in
    if (
      res?.payload?.is_terms_accept == 1 &&
      res?.payload?.access_token &&
      routerData?.mobile_no
    ) {
      await analyticsService.setUserId(routerData.mobile_no);
    }

    Keyboard.dismiss();
    if (res?.payload?.is_terms_accept != 1 && res?.payload) {
      navigation.navigate('Terms', {...res?.payload});
    }
    console.log('password::::', res);
  };

  const loginWithOtp = async () => {
    const payload = {
      PHNO: routerData.mobile_no,
      login_with_otp: 1,
    };
    const res = await dispatch(sendEntollmentOtp(payload));
    if (res.payload.data) {
      navigation.navigate('Otp', {...routerData});
    }
  };

  const forgotPassword = async () => {
    // navigation.navigate('ForgotPassword')
    const payload = {
      PHNO: routerData.mobile_no,
      login_with_otp: 1,
    };
    const res = await dispatch(sendEntollmentOtp(payload));
    navigation.navigate('PasswordOtp', {...routerData, is_reset: true});
  };

  const toggleVisibility = () => {
    setPasswordHide(!passwordHide);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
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
            password: '',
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
              <Text style={styles.info_text}>Enter the Password</Text>
              <View style={styles.input_wrapper}>
                <TextInput
                  style={styles.input}
                  keyboardType="default"
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  allowFontScaling={false}
                  secureTextEntry={passwordHide}
                />
                <TouchableOpacity
                  onPress={toggleVisibility}
                  style={styles.eyeIcon}>
                  {passwordHide ? (
                    <Images.Svg.Hide height={25} width={25} />
                  ) : (
                    <Images.Svg.View height={25} width={25} />
                  )}
                </TouchableOpacity>
              </View>

              {touched.password && errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}
              <View style={styles.button_wrapper}>
                <CustomButton
                  title="Submit"
                  onPress={handleSubmit}
                  buttonStyle={styles.customButton}
                  textStyle={styles.customButtonText}
                />
              </View>
              <View style={styles.forgotWrapper}>
                <TouchableOpacity
                  style={styles.forgotBtn}
                  onPress={forgotPassword}>
                  <Text style={styles.forgotBtnText}>Forgot password ?</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={loginWithOtp} style={styles.otpBtn}>
                  <Text style={styles.otpBtnText}>Login with OTP</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Password;
