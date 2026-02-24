import React from 'react';
import {
  View,
  TextInput,
  Keyboard,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {styles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import Images from '../../../../assets';
import {screens, useOnboardingTheme} from '../../../../constants';
import {ILoginProps} from './types';
import CustomButton from '../../../../component/button';
import {Formik} from 'formik';
import * as yup from 'yup';
import {useDispatch} from 'react-redux';
import {userLogin} from '../../slice/auth.thunk';
import {AppDispatch} from '../../../../redux-store';
import Text from '../../../../component/text';

const validationSchema = yup.object().shape({
  mobile_no: yup
    .string()
    .required('Please enter valid mobile number')
    .min(10, 'Please enter valid mobile number'),
});

const Login: React.FC<ILoginProps> = ({navigation}) => {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useOnboardingTheme();

  const handleSubmit = async (value: any) => {
    let payload = {
      program_id: 1,
      source_from: '',
      mobile_no: value.mobile_no,
      signinotp: 1,
      forgotpassword: 0,
    };
    const res = await dispatch(userLogin(payload));
    if (res.payload.user_role_id) {
      console.log('mobilenumberres::::', res);
      if (res.payload.user_role_id == 11) {
        if (res?.payload?.is_first_login == 0) {
          const routerData = res?.payload;
          navigation.navigate('PasswordOtp', {...routerData, is_reset: true});
        } else {
          navigation.navigate('Password', {...res.payload});
        }
      } else {
        navigation.navigate('Otp', {...res.payload});
      }
    }
    Keyboard.dismiss();
  };

  //login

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
          <Images.Svg.Logo />
        </View>
        <Formik
          initialValues={{
            mobile_no: '',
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
              <Text style={styles.heading}>Welcome to Wella Plus</Text>
              <Text style={styles.info_text}>Log in to your account</Text>

              <View style={styles.input_wrapper}>
                <Images.Svg.flag />
                <Text style={styles.country_code}>+91</Text>
                <TextInput
                  style={styles.input}
                  onChangeText={handleChange('mobile_no')}
                  onBlur={handleBlur('mobile_no')}
                  value={values.mobile_no}
                  keyboardType="numeric"
                  maxLength={10}
                  placeholder="Mobile number"
                  allowFontScaling={false}
                />
              </View>
              {touched.mobile_no && errors.mobile_no ? (
                <Text style={styles.errorText}>{errors.mobile_no}</Text>
              ) : null}
              <View style={styles.button_wrapper}>
                <CustomButton
                  title="Login"
                  onPress={handleSubmit}
                  buttonStyle={styles.customButton}
                  textStyle={styles.customButtonText}
                />
              </View>
            </View>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
