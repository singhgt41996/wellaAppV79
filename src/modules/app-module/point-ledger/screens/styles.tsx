import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.white,
    },
    page_view: {
      flex: 1,
      backgroundColor: theme.white,
      padding: 15,
    },
    point_detail_wrapper: {
      flexDirection: 'row',
      backgroundColor: theme.primaryBackground,
      paddingVertical: 15,
      borderRadius: 10,
      paddingHorizontal: 5,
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
      color: theme.white,
      ...fonts.primaryRegular_16,
    },
    point_text: {
      color: theme.white,
      ...fonts.primaryRegular_11,
      textAlign: 'center',
    },

    trasection_tile: {
      flexDirection: 'row',
      paddingHorizontal: 5,
      borderBottomWidth: 1,
      borderColor: theme.borderColor,
      paddingVertical: 15,
    },
    trasection_detail: {
      justifyContent: 'center',
      alignItems: 'flex-start',
      width: '100%',
    },
    trasenctionId: {
      ...fonts.primaryMedium_12,
      color: theme.primaryBackground,
      marginBottom: 5,
      width: '50%',
    },
    entry_date: {
      ...fonts.primaryThin_12,
      color: theme.primaryBackground,
      textAlign: 'right',
      width: '50%',
    },
    entry_name: {
      ...fonts.primaryMedium_12,
      color: theme.primaryBackground,
      marginBottom: 5,
    },
    invoiceNumber: {
      ...fonts.primaryThin_12,
      color: theme.primaryBackground,
      width: '50%',
    },
    debit_points: {
      ...fonts.primaryBold_12,
      color: theme.danger,
      width: '50%',
      textAlign: 'right',
      textAlignVertical: 'bottom',
    },
    credit_points: {
      ...fonts.primaryBold_12,
      color: theme.success,
      width: '50%',
      textAlign: 'right',
      textAlignVertical: 'bottom',
    },

    filter_werapper: {
      flexDirection: 'row',
      paddingVertical: 10,
    },
    date_wrapper: {
      width: '55%',
    },

    select_wrapper: {
      width: '45%',
      alignItems: 'flex-end',
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
