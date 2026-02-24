import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageWrapper: {
      flex: 1,
      backgroundColor: theme.white,
    },
    pageView: {
      backgroundColor: theme.white,
      paddingHorizontal: 16,
      paddingBottom: 16,
    },
    topWrapper: {
      paddingVertical: 10,
    },
    productName: {
      ...fonts.primaryBold_16,
      color: theme.primaryBackground,
      marginBottom: 10,
    },
    tableWrapper: {},
    row: {
      flexDirection: 'row',
      borderWidth: 0.5,
      borderColor: theme.borderColor,
      padding: 5,
    },
    th: {
      flex: 1,
      borderWidth: 0.5,
      borderColor: theme.borderColor,
      padding: 5,
      color: theme.primaryBackground,
      ...fonts.primaryBold_12,
    },
    td: {
      flex: 1,
      borderWidth: 0.5,
      borderColor: theme.borderColor,
      padding: 5,
      color: theme.primaryBackground,
      ...fonts.primaryMedium_12,
    },
    denominaitonWrapper: {
      paddingVertical: 15,
    },
    heading: {
      ...fonts.primaryBold_16,
      color: theme.primaryBackground,
      marginBottom: 10,
    },
    voucherWrapper: {
      backgroundColor: theme.textDark,
      padding: 10,
      borderRadius: 5,
      marginBottom: 3,
    },
    voucherRow: {
      flexDirection: 'row',
      borderWidth: 0.5,
      borderColor: theme.borderColor,
      // padding: 5
    },
    voucherHeading: {
      flex: 1,
      color: theme.primaryBackground,
      ...fonts.primaryBold_12,
      padding: 7,
    },
    voucherDetail: {
      flex: 1,
      borderLeftWidth: 1,
      borderColor: theme.borderColor,
      padding: 7,
      flexDirection: 'row',
    },
    copyIcon: {},
    code: {
      color: theme.primaryBackground,
      ...fonts.primaryBold_12,
      marginRight: 10,
    },
    reason: {
      ...fonts.primaryMedium_16,
      color: theme.error,
    },
  });
