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
      color: theme.primaryBackground,
    },
    end_wrapper: {
      width: '50%',
      textAlign: 'right',
      ...fonts.primaryThin_10,
      color: theme.primaryBackground,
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
    },
    tabs_wrapper: {
      flexDirection: 'row',
    },
    tabs: {
      flex: 1,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.white,
      borderRadius: 8,
      margin: 3,
    },
    tab_selected: {
      // borderBottomWidth: 3,
      // borderBottomColor: "#000"
      backgroundColor: '#FFC72C',
      paddingHorizontal: 5,
      borderRadius: 8,
    },
    tabs_text: {
      textAlign: 'center',
      ...fonts.primaryBold_10,
    },
    detail: {
      backgroundColor: theme.white,
      paddingHorizontal: 15,
      marginTop: 15,
      borderRadius: 10,
      paddingVertical: 20,
    },
    heading: {
      ...fonts.primaryBold_18,
      marginBottom: 10,
    },
    info: {
      ...fonts.primaryThin_14,
      marginBottom: 7,
      lineHeight: 18,
    },
    skuWrapper: {
      paddingHorizontal: 10,
      // borderWidth: 1,
      // borderColor: theme.borderColor,
      borderRadius: 7,
      marginBottom: 10,
    },
    schemeImg: {
      width: '100%',
      height: 150,
    },
  });
