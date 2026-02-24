import React from 'react';
import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';
import {Membership} from '../../../../../assets/images/svg';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageStyle: {
      paddingHorizontal: 15,
    },
    tierWrapper: {
      backgroundColor: '#323232',
      padding: 10,
      borderRadius: 10,
      marginBottom: 20,
    },
    tier: {
      backgroundColor: '#1F2123',
      padding: 10,
      flexDirection: 'row',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.primaryBackground,
      marginBottom: 10,
    },
    tierNameWrapper: {
      width: '19%',
    },
    tierImgWrapper: {
      width: '100%',
      backgroundColor: theme.primaryBackground,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 10,
      marginBottom: 5,
      borderRadius: 7,
    },
    tierImg: {
      width: 35,
      height: 35,
    },
    tierName: {
      backgroundColor: theme.primaryBackground,
      padding: 7,
      borderRadius: 5,
    },
    tierNameText: {
      color: theme.white,
      textAlign: 'center',
      ...fonts.primaryBold_7,
    },
    tierInfo: {
      width: '75%',
      paddingHorizontal: 10,
      justifyContent: 'center',
    },
    tierSlab: {
      color: theme.white,
      ...fonts.primaryRegular_12,
      marginBottom: 5,
    },
    price: {
      color: theme.white,
      ...fonts.primaryBold_14,
      marginBottom: 5,
    },
    tierDiscription: {
      color: theme.white,
      ...fonts.primaryRegular_12,
      lineHeight: 15,
    },
    infoWrapper: {
      backgroundColor: theme.darkBackground,
      marginVertical: 30,
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 5,
      flexDirection: 'row',
      alignItems: 'center',
    },
    infoText: {
      color: theme.white,
      ...fonts.primaryThin_14,
      lineHeight: 18,
      marginLeft: 10,
    },
  });
