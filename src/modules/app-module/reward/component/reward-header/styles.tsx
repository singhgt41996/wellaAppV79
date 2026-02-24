import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    back_button_wrapper: {
      flexDirection: 'row',
      paddingHorizontal: 15,
      paddingVertical: 20,
      alignItems: 'center',
      backgroundColor: theme.primaryBackground,
    },
    back_button_white_wrapper: {
      flexDirection: 'row',
      paddingHorizontal: 15,
      paddingVertical: 20,
      alignItems: 'center',
      backgroundColor: theme.white,
    },
    button: {
      width: '10%',
    },
    text_white: {
      color: theme.white,
      ...fonts.primaryBold_18,
      width: '80%',
    },
    text_black: {
      color: theme.primaryBackground,
      ...fonts.primaryBold_18,
      width: '80%',
    },
    cartWrapper: {
      width: '10%',
    },
  });
