import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageView: {
      flex: 1,
      backgroundColor: theme.white,
      paddingHorizontal: 16,
      paddingVertical: 20,
    },
    errorText: {
      color: theme.error,
      ...fonts.primaryThin_12,
    },
    buttonStyle: {
      backgroundColor: theme.primaryBackground,
      height: 50,
      marginTop: 20,
      marginBottom: 50,
    },
    buttonTextStyle: {
      color: theme.white,
      ...fonts.primaryBold_18,
    },
  });
