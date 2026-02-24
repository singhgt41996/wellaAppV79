import React from 'react';
import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000',
      marginBottom: 20,
    },
    modalAlign: {
      flex: 1,
      justifyContent: 'flex-end',
      // alignItems: 'center',
      marginTop: 22,
    },
    modalView: {
      backgroundColor: '#000',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 15,
      // alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 10,
        height: 0,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      width: '100%',
    },
    closeButtonWrapper: {
      alignItems: 'flex-end',
      padding: 10,
      marginBottom: 15,
    },
    closeBtn: {
      width: 20,
      height: 20,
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
      ...fonts.primaryBold_8,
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
    },
  });
