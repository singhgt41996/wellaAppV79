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

    buttonStyle: {
      backgroundColor: theme.primaryBackground,
      borderWidth: 1,
      borderColor: theme.white,
      height: 50,
      width: '100%',
      marginVertical: 20,
      marginBottom: 30,
    },
    textStyle: {
      color: theme.white,
      ...fonts.primaryBold_16,
    },
    addshoppeingAddress: {
      flexDirection: 'row',
      paddingVertical: 10,
    },
    label: {
      width: '70%',
      ...fonts.primaryMedium_16,
      color: theme.primaryBackground,
    },
    addAddressBtn: {
      width: '30%',
      height: 25,
      backgroundColor: theme.primaryBackground,
      alignSelf: 'flex-end',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 4,
    },
    addAddressBtnText: {
      ...fonts.primaryMedium_11,
      color: theme.white,
    },
    addressCard: {
      flexDirection: 'row',
      padding: 10,
    },
    radioWrapper: {
      width: '10%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    radiobutton: {
      height: 20,
      width: 20,
      borderWidth: 2,
      borderColor: theme.primaryBackground,
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    radioCircle: {
      height: 10,
      width: 10,
      backgroundColor: theme.primaryBackground,
      borderRadius: 7,
    },
    unselectradioCircle: {
      height: 10,
      width: 10,
      backgroundColor: theme.white,
      borderRadius: 7,
    },
    addressWrapper: {
      width: '90%',
    },
    name: {
      ...fonts.primaryBold_14,
      color: theme.black,
      marginBottom: 5,
      textTransform: 'capitalize',
    },
    address: {
      ...fonts.primaryMedium_14,
      color: theme.black,
    },
    PointWrapper: {
      backgroundColor: theme.primaryBackground,
      paddingHorizontal: 15,
      paddingVertical: 10,
      borderRadius: 5,
    },
    pointTyle: {
      flexDirection: 'row',
      paddingVertical: 3,
    },
    headingWrapper: {
      flex: 1,
    },
    heading: {
      ...fonts.primaryBold_12,
      color: theme.white,
    },
    valueWrapper: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    value: {
      ...fonts.primaryBold_12,
      color: theme.white,
      marginLeft: 7,
    },
  });
