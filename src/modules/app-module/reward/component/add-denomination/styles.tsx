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
      backgroundColor: theme.primaryBackground,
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
    },
    closeBtn: {
      width: 20,
      height: 20,
    },
    detailWrapper: {
      flexDirection: 'row',
      marginVertical: 7,
    },
    dataWrapper: {
      flex: 1,
      backgroundColor: theme.white,
      marginHorizontal: 7,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    headingWrapper: {
      paddingHorizontal: 15,
      paddingVertical: 20,
    },
    heading: {
      ...fonts.primaryBold_30,
      color: theme.white,
    },
    displayText: {
      ...fonts.primaryRegular_16,
      color: theme.black,
      paddingLeft: 10,
    },
    buttonWrapper: {
      flexDirection: 'row',
      paddingHorizontal: 5,
      marginVertical: 20,
    },
    cancelBtn: {
      width: '48%',
      margin: '1%',
      backgroundColor: theme.primaryBackground,
      height: 50,
    },
    cancelBtnText: {
      color: theme.white,
      ...fonts.primaryBold_18,
    },
    submitBtn: {
      width: '48%',
      margin: '1%',
      backgroundColor: theme.white,
      height: 50,
    },
    submitButtonText: {
      color: theme.primaryBackground,
      ...fonts.primaryBold_18,
    },
    qtyWrapper: {
      flex: 0.6,
      backgroundColor: theme.primaryBackground,
      marginHorizontal: 7,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    qtyText: {
      ...fonts.primaryMedium_16,
      color: theme.white,
    },
    totalPoints: {
      flexDirection: 'row',
      paddingHorizontal: 15,
      paddingTop: 15,
    },
    pointLabel: {
      flex: 2,
      ...fonts.primaryMedium_16,
      color: theme.white,
    },
    pointValue: {
      flex: 1,
      ...fonts.primaryMedium_16,
      color: theme.white,
      textAlign: 'right',
    },
    lables: {
      color: theme.white,
      ...fonts.primaryMedium_12,
      flex: 1,
      marginLeft: 15,
    },
  });
