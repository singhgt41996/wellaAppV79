// CustomButton.tsx

import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  View,
  TextInput,
  Pressable,
} from 'react-native';
import {InputProps} from './types'; // Adjust the path according to your project structure
import {getComponentStyle, getComponentTextStyle, styles} from './styles';
import Text from '../text';

const CustomInput: React.FC<InputProps> = ({
  placeholder,
  onChangeText,
  onBlur,
  value,
  keyboardType,
  error,
  is_invalid,
  is_verfy,
  verify_text,
  onVerfiyPress,
  disable = false,
  is_verified = false,
  is_required = false,
  maxLength,
}) => {
  return (
    <View style={styles.custom_input}>
      <View style={[styles.input_wrapper, getComponentStyle(disable)]}>
        <Text style={styles.input_label_wrapper}>
          {placeholder} {is_required && '*'}
        </Text>
        <View style={styles.input_with_button_wrapper}>
          <TextInput
            style={[styles.input, getComponentTextStyle(disable)]}
            onChangeText={onChangeText}
            onBlur={onBlur}
            value={value}
            keyboardType={keyboardType}
            editable={!disable}
            allowFontScaling={false}
            maxLength={maxLength}
            autoCorrect={false}
            autoCapitalize="none"
          />
          {is_verfy && !is_verified ? (
            <Pressable style={styles.verify_btn} onPress={onVerfiyPress}>
              <Text style={styles.verify_btn_text}>{verify_text}</Text>
            </Pressable>
          ) : is_verfy && is_verified ? (
            <View style={styles.verifed_btn}>
              <Text style={styles.veried_btn_text}>Verified</Text>
            </View>
          ) : (
            ''
          )}
        </View>
      </View>
      {is_invalid && <Text style={styles.input_error}>{error}</Text>}
    </View>
  );
};

export default CustomInput;
