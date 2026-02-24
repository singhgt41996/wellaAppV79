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
    productWrapper: {
      // flexDirection: 'row',
      // flexWrap: 'wrap'
      flex: 1,
    },
    product: {
      width: '48%',
      borderWidth: 0.3,
      borderColor: theme.black,
      paddingHorizontal: 15,
      paddingVertical: 15,
      borderRadius: 5,
      backgroundColor: theme.white,
    },
    productImg: {
      height: 150,
      width: '100%',
      objectFit: 'contain',
    },
    title: {
      ...fonts.primaryMedium_16,
      color: theme.black,
    },
    price: {
      ...fonts.primaryMedium_16,
      color: theme.black,
      marginBottom: 10,
    },
    infoWrapper: {
      flexDirection: 'row',
    },
    infoText: {
      ...fonts.primaryRegular_10,
      marginLeft: 10,
      width: '80%',
      color: theme.black,
      lineHeight: 12,
    },
    wellaInfoText: {
      marginTop: 5,
      ...fonts.primaryRegular_10,
      color: theme.black,
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
