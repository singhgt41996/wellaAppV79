import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      height: 90,
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      backgroundColor: theme.primaryBackground,
      width: '100%',
      // paddingVertical: 0
      // backgroundColor: 'transparent'
    },
    tab: {
      width: 72,
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabText: {
      color: theme.white,
      marginTop: 5,
      ...fonts.primaryMedium_12,
    },
  });
