import {Unsubscribe} from '@reduxjs/toolkit';
import {screens} from '../../constants';

interface IAuthStackParams extends Record<string, any> {
  Landing: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  Otp: {userId: number};
  Password: {userId: number};
  PasswordOtp: undefined;
  PasswordReset: undefined;
  NewPassword: undefined;
  SchemaSelector: undefined;
  Terms: undefined;
}
