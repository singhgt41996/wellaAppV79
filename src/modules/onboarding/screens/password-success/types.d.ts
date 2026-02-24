import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {IAuthStackParams} from '../../../../navigation/auth-stack/types';

export type IPasswordSuccess = NativeStackScreenProps<
  IAuthStackParam,
  'PasswordSuccess'
>;
