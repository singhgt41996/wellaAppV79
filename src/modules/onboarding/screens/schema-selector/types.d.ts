import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {IAuthStackParams} from '../../../../navigation/auth-stack/types';
import {IAppStackParams} from '../../../../navigation/app-stack/types';

// SchemaSelector can be accessed from both Auth and App stacks
export type ISchemaSelector =
  | NativeStackScreenProps<IAuthStackParams, 'SchemaSelector'>
  | NativeStackScreenProps<IAppStackParams, 'SchemaSelector'>;
