import {StyleSheet} from 'react-native';
import {colors, fonts, DEFAULT_APP_THEME} from '../../constants';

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
      backgroundColor: '',
    },
    button: {
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    text_white: {
      color: theme.textSecondary,
      ...fonts.primaryBold_20,
    },
    text_black: {
      color: theme.textPrimary,
      ...fonts.primaryBold_20,
    },
  });
