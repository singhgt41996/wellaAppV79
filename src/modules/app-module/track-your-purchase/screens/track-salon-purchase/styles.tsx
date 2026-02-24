import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';
import {Dimensions} from 'react-native';
const {width, height} = Dimensions.get('window');

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    contentWrapper: {
      flex: 1,
      backgroundColor: theme.tertiaryBackground,
      padding: 20,
    },
    card_wrapper: {
      backgroundColor: theme.secondaryBackground,
      padding: 15,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#DEDEDE',
      marginBottom: 15,
    },
    point_detail_wrapper: {
      flexDirection: 'row',
      backgroundColor: theme.primaryBackground,
      paddingVertical: 15,
      borderRadius: 10,
      paddingHorizontal: 5,
      marginBottom: 15,
    },
    coin_wrapper: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 7,
    },
    point_detail: {
      width: '33%',
      flexDirection: 'column',
      paddingHorizontal: 20,
      alignItems: 'center',
    },
    point_detail_data: {
      width: '33%',
      flexDirection: 'column',
      paddingHorizontal: 20,
      borderRightWidth: 0.3,
      borderLeftWidth: 0.3,
      borderColor: theme.white,
    },
    point_number: {
      color: theme.textSecondary,
      ...fonts.primaryRegular_16,
    },
    point_text: {
      color: theme.textSecondary,
      ...fonts.primaryRegular_11,
    },

    iconWrapper: {
      padding: 10,
      backgroundColor: '#7E479A1A',
      color: theme.buttonPrimary,
      borderRadius: 8,
    },
    month_name: {
      ...fonts.primaryMedium_16,
      color: theme.black,
      fontWeight: '500',
    },
    amount: {
      ...fonts.primaryMedium_16,
      color: theme.black,
      fontWeight: '500',
    },

    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
