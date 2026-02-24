import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    containter: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    page_view: {
      backgroundColor: theme.light,
      padding: 15,
      flex: 1,
    },
    scheme_wrapper: {
      backgroundColor: theme.white,
      paddingHorizontal: 10,
      borderRadius: 6,
      marginBottom: 12,
    },
    top_wrapper: {
      paddingVertical: 10,
      flexDirection: 'row',
      borderBottomWidth: 0.2,
      borderColor: theme.borderColor,
    },
    Bottom_wrapper: {
      paddingVertical: 10,
      flexDirection: 'row',
      borderTopWidth: 0.2,
      borderColor: theme.borderColor,
    },
    start_wrapper: {
      width: '50%',
      textAlign: 'left',
      ...fonts.primaryThin_10,
      color: theme.black,
    },
    end_wrapper: {
      width: '50%',
      textAlign: 'right',
      ...fonts.primaryThin_10,
      color: theme.black,
      justifyContent: 'center',
      alignItems: 'center',
    },
    middile_wrapper: {
      flexDirection: 'row',
      paddingVertical: 10,
    },
    img_wrapper: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 5,
      paddingTop: 15,
    },
    prodoct_detial: {
      width: '100%',
      justifyContent: 'center',
    },
    title: {
      ...fonts.primaryRegular_16,
      marginBottom: 5,
    },
    discription: {
      ...fonts.primaryThin_12,
      lineHeight: 15,
    },
    schemeImg: {
      width: '100%',
      height: 150,
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
