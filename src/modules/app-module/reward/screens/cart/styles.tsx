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
      backgroundColor: theme.light,
      padding: 15,
    },
    cartItem: {
      width: '100%',
      borderWidth: 1,
      borderColor: theme.black,
      padding: 10,
      borderRadius: 10,
      marginBottom: 10,
      backgroundColor: theme.white,
    },
    cartImg: {
      width: '100%',
      height: 150,
      marginBottom: 10,
      objectFit: 'contain',
    },
    productName: {
      ...fonts.primaryBold_16,
      color: theme.black,
      marginBottom: 10,
    },
    footerWrapper: {
      paddingVertical: 30,
    },
    dataWrepper: {
      flexDirection: 'row',
      paddingHorizontal: 10,
    },
    lable: {
      flex: 2,
      ...fonts.primaryMedium_16,
      color: theme.black,
      marginBottom: 10,
    },
    value: {
      flex: 1,
      ...fonts.primaryMedium_16,
      color: theme.black,
      marginBottom: 10,
      textAlign: 'right',
    },
    buttonStyle: {
      backgroundColor: theme.primaryBackground,
      borderWidth: 1,
      borderColor: theme.white,
      height: 50,
      width: '100%',
      marginVertical: 20,
    },
    textStyle: {
      color: theme.white,
      ...fonts.primaryBold_16,
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
