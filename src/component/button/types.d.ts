// types.d.ts

import { ViewStyle, TextStyle } from 'react-native';

export interface ButtonProps {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    buttonStyle?: ViewStyle;
    textStyle?: TextStyle;
}
