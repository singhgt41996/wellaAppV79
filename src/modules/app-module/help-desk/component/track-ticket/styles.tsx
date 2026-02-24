import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 10,
    },
    card_wrapper: {
      backgroundColor: theme.light,
      padding: 10,
      borderRadius: 8,
      marginBottom: 10,
    },
    status_wrapper: {
      flexDirection: 'row',
      marginBottom: 5,
    },
    ticket_id: {
      width: '50%',
      textAlign: 'left',
      color: theme.primaryBackground,
      ...fonts.primaryBold_14,
    },
    status: {
      width: '50%',
      textAlign: 'right',
      color: theme.danger,
      ...fonts.primaryBold_14,
    },
    detail_wrapper: {
      flexDirection: 'row',
    },
    data_wrapper: {
      width: '90%',
    },
    reason: {
      color: theme.primaryBackground,
      ...fonts.primaryThin_14,
      marginBottom: 3,
    },
    date: {
      color: theme.primaryBackground,
      ...fonts.primaryThin_12,
    },
    img_wrapper: {},
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export const changeStatus = (theme: any, status: number) => {
  if (status == 0) {
    return {color: theme.error};
  } else if (status == 1) {
    return {color: theme.success};
  } else if (status == 2) {
    return {color: theme.error};
  } else if (status == 3) {
    return {color: theme.error};
  }
};
