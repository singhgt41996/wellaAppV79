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
      paddingHorizontal: 15,
    },
    heading: {
      color: theme.primaryBackground,
      marginVertical: 20,
      ...fonts.primaryMedium_30,
    },
  });
