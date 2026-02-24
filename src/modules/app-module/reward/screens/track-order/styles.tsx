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

    tabs_wrapper: {
      flexDirection: 'row',
    },
    tabs: {
      flex: 1,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.textDark,
      borderRadius: 40,
      margin: 3,
      paddingHorizontal: 8,
    },
    tab_selected: {
      // borderBottomWidth: 3,
      // borderBottomColor: "#000"
      backgroundColor: theme.primaryBackground,
      paddingHorizontal: 5,
      borderRadius: 40,
    },
    tabs_text: {
      textAlign: 'center',
      ...fonts.primaryBold_10,
      color: theme.white,
    },
    selectedText: {
      textAlign: 'center',
      ...fonts.primaryBold_10,
      color: theme.white,
    },
    status_tabs_wrapper: {
      flexDirection: 'row',
      backgroundColor: theme.white,
      marginVertical: 10,
    },
    status_tabs: {
      flex: 1,
      height: 50,
      alignItems: 'center',
      justifyContent: 'center',
    },
    status_tab_selected: {
      borderBottomWidth: 3,
      borderBottomColor: theme.primaryBackground,
    },
    status_tabs_text: {
      textAlign: 'center',
      ...fonts.primaryMedium_14,
      color: theme.primaryBackground,
      textTransform: 'capitalize',
    },
    status_tabs_text_unselected: {
      textAlign: 'center',
      ...fonts.primaryThin_14,
      color: theme.primaryBackground,
      textTransform: 'capitalize',
    },
    rewardProduct: {
      backgroundColor: 'rgba(217, 217, 217, 0.25)',
      borderRadius: 8,
      marginVertical: 5,
      borderWidth: 0.2,
      borderColor: theme.primaryBackground,
    },
    topWrapper: {
      backgroundColor: theme.primaryBackground,
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderRadius: 6,
      flexDirection: 'row',
    },
    OrderWrapper: {
      flex: 1,
    },
    orderText: {
      ...fonts.primaryMedium_14,
      color: theme.white,
      lineHeight: 20,
    },
    PointWrapper: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    pointText: {
      ...fonts.primaryMedium_16,
      color: theme.white,
      marginLeft: 10,
    },
    bottomWrapper: {
      padding: 20,
      flexDirection: 'row',
    },
    imgWrapper: {
      flex: 1,
    },
    rewardImg: {},
    productWrapper: {
      flex: 1,
      justifyContent: 'center',
    },
    productName: {
      ...fonts.primaryMedium_16,
      color: theme.primaryBackground,
      marginBottom: 8,
    },
    qty: {
      ...fonts.primaryMedium_14,
      color: theme.primaryBackground,
      marginBottom: 10,
    },
    statusWrapper: {
      width: '90%',
      backgroundColor: theme.white,
      padding: 8,
      borderRadius: 40,
    },
    statusPending: {
      textAlign: 'center',
      color: theme.errorText,
      ...fonts.primaryBold_16,
    },
    prodImg: {
      height: 100,
      width: '90%',
      objectFit: 'contain',
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
    rewardTat: {
      flexDirection: 'row',
      paddingVertical: 10,
      borderWidth: 0.3,
      borderColor: theme.primaryBackground,
      borderRadius: 5,
      marginBottom: 10,
    },
    infoIcon: {
      width: '10%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    discription: {
      width: '90%',
      ...fonts.primaryThin_12,
      lineHeight: 15,
      paddingHorizontal: 10,
    },
  });
