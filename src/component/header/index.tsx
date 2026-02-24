import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  View,
  Pressable,
  StatusBar,
} from 'react-native';
import {getStyles} from './styles';
import {HeaderProps} from './types';
import Images from '../../assets';
import {useNavigation} from '@react-navigation/native';
import Text from '../text';
import {useAppTheme} from '../../constants/theme';

const CustomHeader: React.FC<HeaderProps> = ({title, isWhite, onBack}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation();
  const goBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };
  return (
    <>
      <View>
        <StatusBar
          backgroundColor={
            isWhite ? theme.secondaryBackground : theme.primaryBackground
          }
          barStyle={isWhite ? 'dark-content' : 'light-content'}
        />
        <View
          style={
            isWhite
              ? styles.back_button_white_wrapper
              : styles.back_button_wrapper
          }>
          <TouchableOpacity
            style={styles.button}
            onPress={goBack}
            activeOpacity={0.7}
            hitSlop={{top: 15, bottom: 15, left: 15, right: 15}}>
            {isWhite ? (
              <Images.Svg.BackIconBlack color={theme.textPrimary} />
            ) : (
              <Images.Svg.BackIconWhite color={theme.textSecondary} />
            )}
          </TouchableOpacity>
          <Text style={isWhite ? styles.text_black : styles.text_white}>
            {title}
          </Text>
        </View>
      </View>
    </>
  );
};

export default CustomHeader;
