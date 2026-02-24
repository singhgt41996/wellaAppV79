import React from 'react';
import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    header_wrapper: {
      backgroundColor: theme.primaryBackground,
      flexDirection: 'row',
      padding: 10,
    },
    logo_wrapper: {
      width: '70%',
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      overflow: 'hidden',
      // alignItems: 'center'
    },
    pageName: {
      ...fonts.primaryMedium_14,
      color: theme.white,
      width: '60%',
    },
    logo: {
      width: '20%',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 15,
    },
    bugger_menu: {
      marginRight: 10,
      width: '10%',
    },
    notification_wrapper: {
      flexDirection: 'row',
      width: '30%',
      justifyContent: 'flex-end',
    },
    points_wrapper: {
      backgroundColor: theme.darkBackground,
      height: 30,
      marginHorizontal: 10,
      borderRadius: 30,
      paddingHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    points_text: {
      color: theme.white,
      marginLeft: 4,
      ...fonts.primaryBold_14,
    },
    notifications: {
      backgroundColor: theme.darkBackground,
      height: 30,
      width: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 30,
    },
    user_name_wrapper: {
      backgroundColor: theme.primaryBackground,
      padding: 15,
    },
    name_text: {
      // fontSize: 30,
      fontWeight: '600',
      color: theme.white,
      ...fonts.primaryThin_26,
      marginBottom: 5,
      textTransform: 'capitalize',
    },
    outlet_name: {
      ...fonts.primaryRegular_12,
      color: theme.light,
    },
    tierWrapper: {
      paddingHorizontal: 15,
    },

    slider_wrapper: {
      backgroundColor: theme.primaryBackground,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingBottom: 30,
    },
    bannerImg: {
      height: 200,
      width: '100%',
      borderRadius: 20,
    },
    bottom_wrapper: {
      marginTop: -30,
      backgroundColor: theme.primaryBackground,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      paddingTop: 15,
    },
    menu_wrapper: {
      // padding: 15,
      // flexDirection: 'row',
      flexWrap: 'wrap',
      borderRadius: 20,
      overflow: 'hidden',
      backgroundColor: theme.white,
      marginHorizontal: 15,
      paddingHorizontal: 10,
      marginBottom: 20,
    },
    menu: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 15,
      paddingHorizontal: 10,
      flexDirection: 'row',
      borderBottomWidth: 0.5,
      borderColor: DEFAULT_APP_THEME.borderColor,
    },
    menu_img: {
      width: '15%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    moduleIcon: {
      height: 20,
      width: 20,
    },
    img_wrapper: {
      backgroundColor: theme.light,
      height: 50,
      width: 50,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
    },
    textWrapper: {
      width: '75%',
      paddingLeft: '6%',
    },
    menu_text: {
      fontWeight: '600',
      textAlign: 'left',
      marginBottom: 5,
      ...fonts.primaryBold_18,
      color: theme.black,
    },
    menuInfo: {
      textAlign: 'left',
      ...fonts.primaryThin_10,
      color: theme.darkBackground,
    },
    leftAeroWrapper: {
      width: '10%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    aeroImg: {
      height: 30,
      width: 30,
      backgroundColor: theme.light,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 30,
    },

    userTierWrapper: {
      width: '28%',
      flexDirection: 'row',
      borderWidth: 2,
      borderColor: 'theme.tierGold',
      height: 35,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 5,
      borderRadius: 5,
      marginBottom: 10,
    },

    tierImgWrapper: {
      width: '30%',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 5,
    },
    tierImg: {
      width: 25,
      height: 25,
    },
    tierContent: {
      width: '70%',
      // paddingLeft: 5,
      justifyContent: 'center',
      flexDirection: 'column',
      alignSelf: 'center',
    },
    currentTier: {
      color: 'theme.tierGold',
      ...fonts.primaryBold_10,
    },
    membershipText: {
      color: theme.white,
      ...fonts.primaryBold_8,
    },
  });

export const membershipColor = (theme: any, value: any) => {
  if (value == 1) {
    return {color: 'theme.tierBronze'};
  } else if (value == 2) {
    return {color: 'theme.tierSilver'};
  } else if (value == 3) {
    return {color: 'theme.tierGold'};
  } else if (value == 4) {
    return {color: 'theme.tierSilver'};
  }
};
export const membershipBorderColor = (theme: any, value: any) => {
  if (value == 1) {
    return {borderColor: 'theme.tierBronze'};
  } else if (value == 2) {
    return {borderColor: 'theme.tierSilver'};
  } else if (value == 3) {
    return {borderColor: 'theme.tierGold'};
  } else if (value == 4) {
    return {borderColor: 'theme.tierSilver'};
  }
};
