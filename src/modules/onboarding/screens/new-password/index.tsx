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
import {INewPassword} from './types';
import Text from '../../../../component/text';
import * as yup from 'yup';
import {Formik} from 'formik';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../redux-store';
import {confirmPassword} from '../../slice/auth.thunk';
import showAlert from '../../../../component/alert';
import Images from '../../../../assets';
import {useState} from 'react';

const validationSchema = yup.object().shape({
  password: yup
    .string()
    .required('Please enter password')
    .matches(
      /^(?=.*[!@#$%^&*(),.?":{}|<>])(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/,
      'Must be at least 8 characters long and include at least 1 uppercase letter, 1 number, and 1 special character (e.g., !, @, #, etc.)',
    ),
  confirmPassword: yup
    .string()
    .required('Please enter confirm password')
    .matches(
      /^(?=.*[!@#$%^&*(),.?":{}|<>])(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/,
      'Must be at least 8 characters long and include at least 1 uppercase letter, 1 number, and 1 special character (e.g., !, @, #, etc.)',
    ),
});
const NewPassword: React.FC<INewPassword> = ({navigation, route}) => {
  const routerData: any = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const [passwordHide, setPasswordHide] = useState(true);
  const [confirmPasswordHide, setConfirmPasswordHide] = useState(true);

  const handleSubmit = async (value: any) => {
    if (value.password != value.confirmPassword) {
      showAlert({
        title: 'Error',
        message: JSON.parse(
          JSON.stringify('Password entered in both fields doesnot match'),
        ),
        cancelBtnText: 'Ok',
      });
      return;
    }
    console.log(routerData);
    let payload = {
      mobile: routerData?.mobile_no,
      password: value.password,
      confirm_password: value.password,
    };
    console.log(payload);
    const res = await dispatch(confirmPassword(payload));
    console.log('password::::', res);
    if (res?.payload?.access_token) {
      const detail = res.payload;
      navigation.navigate('PasswordSuccess', {...detail});
    }
    Keyboard.dismiss();
  };
  const toggleVisibility = (value: string) => {
    if (value == 'password') setPasswordHide(!passwordHide);
    else setConfirmPasswordHide(!confirmPasswordHide);
  };
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="" isWhite={true} />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.pageView}>
          <Formik
            initialValues={{
              password: '',
              confirmPassword: '',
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
              <View>
                <Text style={styles.title}>Set a new password</Text>
                <Text style={styles.infoText}>
                  Create a new password. Ensure it differs from previous ones
                  for security
                </Text>
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Password</Text>
                  <View style={{position: 'relative'}}>
                    <TextInput
                      placeholder="Password"
                      style={styles.input}
                      keyboardType="default"
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                      value={values.password}
                      allowFontScaling={false}
                      secureTextEntry={passwordHide}
                    />
                    <TouchableOpacity
                      onPress={() => toggleVisibility('password')}
                      style={styles.eyeIcon}>
                      {passwordHide ? (
                        <Images.Svg.Hide height={25} width={25} />
                      ) : (
                        <Images.Svg.View height={25} width={25} />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
                {touched.password && errors.password ? (
                  <Text style={styles.errorText}>{errors.password}</Text>
                ) : null}
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Confirm Password</Text>
                  <View style={{position: 'relative'}}>
                    <TextInput
                      placeholder="Confirm Password"
                      keyboardType="default"
                      style={styles.input}
                      allowFontScaling={false}
                      onChangeText={handleChange('confirmPassword')}
                      onBlur={handleBlur('confirmPassword')}
                      value={values.confirmPassword}
                      secureTextEntry={confirmPasswordHide}
                    />
                    <TouchableOpacity
                      onPress={() => toggleVisibility('confirm')}
                      style={styles.eyeIcon}>
                      {confirmPasswordHide ? (
                        <Images.Svg.Hide height={25} width={25} />
                      ) : (
                        <Images.Svg.View height={25} width={25} />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
                {touched.confirmPassword && errors.confirmPassword ? (
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                ) : null}
                {/* <View>
                                <Text>
                                    Must contain at least 1 special character (e.g., !, @, #, $, etc.)
                                </Text>
                                <Text>
                                    Must contain at least 1 uppercase letter (A-Z)
                                </Text>
                                <Text>
                                    Must contain at least 1 numeric character (0-9)
                                </Text>
                                <Text>
                                    Must be a minimum of [X] characters in length
                                </Text>
                            </View> */}
                <CustomButton
                  title="Update Password"
                  onPress={handleSubmit}
                  buttonStyle={styles.buttonWrapper}
                  textStyle={styles.buttonText}
                />
              </View>
            )}
          </Formik>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default NewPassword;
