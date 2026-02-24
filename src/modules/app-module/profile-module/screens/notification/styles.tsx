import {StyleSheet} from 'react-native';
import {fonts} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageView: {
      backgroundColor: theme.white,
      paddingHorizontal: 15,
      paddingVertical: 20,
      flex: 1,
    },
    notification: {
      borderBottomWidth: 0.5,
      borderColor: theme.borderColor,
      paddingVertical: 10,
    },
    heading: {
      ...fonts.primaryMedium_16,
      color: theme.black,
      marginBottom: 5,
    },
    body: {
      ...fonts.primaryThin_14,
      color: theme.black,
      marginBottom: 3,
    },
    date: {
      textAlign: 'right',
      ...fonts.primaryRegular_14,
      color: theme.black,
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
