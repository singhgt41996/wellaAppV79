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
    salon_name: {
      ...fonts.primaryBold_16,
      fontWeight: '600',
      color: theme.black,
      marginBottom: 6,
    },
    location: {
      ...fonts.primaryRegular_12,
      color: theme.textTertiatry,
      marginBottom: 6,
    },
    pills: {
      backgroundColor: '#D0E5FB',
      borderRadius: 20,
      padding: 10,
      alignSelf: 'center',
    },
    pills_text: {
      color: '#0D7DEC',
      ...fonts.primaryMedium_14,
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
      alignItems: 'center',
      paddingHorizontal: 20,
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
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
