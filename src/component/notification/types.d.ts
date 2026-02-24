// types.d.ts

import {ViewStyle, TextStyle} from 'react-native';
interface message {
  title: string;
  body: string;
  image?: string;
  path?: string;
}

export interface notificationProps {
  message: message | undefined | null;
  onHide: () => void;
  visible?: boolean;
}
