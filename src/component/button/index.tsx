// CustomButton.tsx

import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { ButtonProps } from './types'; // Adjust the path according to your project structure
import { styles } from './styles';
import Text from '../text';

const CustomButton: React.FC<ButtonProps> = ({
    title,
    onPress,
    disabled = false,
    buttonStyle,
    textStyle,
}) => {
    return (
        <TouchableOpacity
            style={[styles.button, buttonStyle, disabled && styles.disabled]}
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={[styles.buttonText, textStyle]}>{title}</Text>
        </TouchableOpacity>
    );
};



export default CustomButton;
