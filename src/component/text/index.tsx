import React from 'react';
import { Text as RNText, StyleSheet, TextProps } from 'react-native';
import { colors, fonts } from '../../constants';

interface CustomTextProps extends TextProps {
    // Additional props can be defined here if needed
}


const Text: React.FC<CustomTextProps> = (props) => (
    <RNText {...props} allowFontScaling={false} style={[styles.text, props.style]}>
        {props.children}
    </RNText>
);

const styles = StyleSheet.create({
    text: {
        ...fonts.primaryRegular_14,
        color: colors.black
    },
});

export default Text;
