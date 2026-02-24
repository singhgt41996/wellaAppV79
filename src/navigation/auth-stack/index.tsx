import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {IAuthStackParams} from './types';
import Otp from '../../modules/onboarding/screens/otp';
import Login from '../../modules/onboarding/screens/login';
import Landing from '../../modules/onboarding/screens/landing';
import Password from '../../modules/onboarding/screens/password';
import ForgotPassword from '../../modules/onboarding/screens/forgot-password';
import PasswordOtp from '../../modules/onboarding/screens/password-otp';
import PasswordReset from '../../modules/onboarding/screens/password-reset';
import NewPassword from '../../modules/onboarding/screens/new-password';
import PasswordSuccess from '../../modules/onboarding/screens/password-success';
import useTrackScreen from '../../hooks/track-screen';
import Terms from '../../modules/onboarding/screens/terms';
import SchemaSelector from '../../modules/onboarding/screens/schema-selector';

const Stack = createNativeStackNavigator<IAuthStackParams>();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={'Landing'} component={Landing} />
      <Stack.Screen name={'Login'} component={Login} />
      <Stack.Screen name={'Otp'} component={Otp} />
      <Stack.Screen name={'Password'} component={Password} />
      <Stack.Screen name={'ForgotPassword'} component={ForgotPassword} />
      <Stack.Screen name={'PasswordOtp'} component={PasswordOtp} />
      <Stack.Screen name={'PasswordReset'} component={PasswordReset} />
      <Stack.Screen name={'NewPassword'} component={NewPassword} />
      <Stack.Screen name={'PasswordSuccess'} component={PasswordSuccess} />
      <Stack.Screen name={'SchemaSelector'} component={SchemaSelector} />
      <Stack.Screen name={'Terms'} component={Terms} />
    </Stack.Navigator>
  );
};

export default AuthStack;
