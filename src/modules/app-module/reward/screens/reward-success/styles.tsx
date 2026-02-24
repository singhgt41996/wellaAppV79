import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.white,
      justifyContent: 'center',
    },
    imgWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    textWrapper: {
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    heading: {
      ...fonts.primaryBold_20,
      color: theme.primaryBackground,
      marginBottom: 10,
    },
    message: {
      ...fonts.primaryThin_16,
      color: theme.primaryBackground,
      marginBottom: 10,
    },
    orderId: {
      ...fonts.primaryRegular_16,
      color: theme.error,
      marginBottom: 10,
    },
    buttonWrapper: {
      flexDirection: 'row',
      padding: 16,
    },
    conitnueBtn: {
      width: '48%',
      backgroundColor: theme.primaryBackground,
      height: 50,
      margin: '1%',
    },
    conitnueBtnText: {
      ...fonts.primaryBold_16,
      color: theme.white,
    },
    trackBtn: {
      width: '48%',
      backgroundColor: theme.white,
      height: 50,
      margin: '1%',
      borderWidth: 1,
      borderColor: theme.error,
    },
    trackBtnText: {
      ...fonts.primaryBold_16,
      color: theme.error,
    },
  });
