// types.d.ts

import { ViewStyle, TextStyle } from 'react-native';

export interface InputProps {
    placeholder: string,
    onChangeText: (text: string) => void,  // Accepts a string parameter
    onBlur?: (e: any) => void,  // No parameters expected
    value: any,
    keyboardType: KeyboardTypeOptions,
    error?: string | undefined,
    is_invalid?: boolean | undefined | false | string,
    is_verfy?: boolean | false,
    verify_text?: string,
    onVerfiyPress?: () => void;
    disable?: boolean;
    is_verified?: boolean
    is_required?: boolean
    maxLength?: number

}
