// types.d.ts

import { ViewStyle, TextStyle } from 'react-native';

export interface HeaderProps {
    title: string;
    // onPress: () => void;
    isWhite: boolean;
    onBack?: () => void;
    iscart?: boolean = false;
}
