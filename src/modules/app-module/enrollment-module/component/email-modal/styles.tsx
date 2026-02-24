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
      // marginTop: 22,
    },
    modalContiner: {
      backgroundColor: theme.modalOverlay,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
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
    buttonWrapper: {
      flexDirection: 'row',
      marginTop: 20,
      marginBottom: 10,
      justifyContent: 'center',
    },
    customButton: {
      backgroundColor: theme.secondaryBackground,
      marginBottom: 20,
      width: '90%',
      borderRadius: 6,
      height: 50,

      // margin: '1%'
    },
    customButtonText: {
      fontSize: 18,
      color: theme.textPrimary,
      fontWeight: '600',
    },

    heading: {
      ...fonts.primaryBold_30,
      textAlign: 'center',
      marginVertical: 10,
      color: theme.textSecondary,
      marginBottom: 20,
    },
    inputWrapper: {},
    input: {
      backgroundColor: theme.secondaryBackground,
      height: 50,
      width: '90%',
      padding: 10,
      borderRadius: 7,
      alignSelf: 'center',
      textAlign: 'center',
      color: theme.black,
      ...fonts.primaryBold_28,
      letterSpacing: 20,
    },
    error: {
      color: theme.white,
      marginLeft: '10%',
      marginTop: 10,
      ...fonts.primaryBold_12,
    },
    headingWrapper: {
      paddingHorizontal: 20,
      paddingVertical: 20,
    },
    info_text: {
      textAlign: 'center',
      ...fonts.primaryMedium_16,
      marginVertical: 10,
      color: theme.textSecondary,
      marginBottom: 30,
      lineHeight: 25,
    },
  });
