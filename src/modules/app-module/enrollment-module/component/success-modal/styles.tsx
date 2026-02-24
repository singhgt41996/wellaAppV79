import React from 'react';
import {StyleSheet} from 'react-native';
import {DEFAULT_APP_THEME} from '../../../../../constants';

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
    },
    modalContiner: {
      flex: 1,
      position: 'relative',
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
      position: 'absolute',
      bottom: 0,
    },
    closeButtonWrapper: {
      alignItems: 'flex-end',
      padding: 10,
    },
    closeBtn: {
      width: 20,
      height: 20,
    },

    img_wrapper: {
      alignItems: 'center',
    },

    heading: {
      fontSize: 34,
      textAlign: 'center',
      marginVertical: 10,
      color: theme.textSecondary,
      marginBottom: 20,
    },

    headingWrapper: {
      paddingHorizontal: 20,
      marginBottom: 30,
    },
    info_text: {
      textAlign: 'center',
      fontSize: 16,
      marginVertical: 10,
      color: theme.textSecondary,
      marginBottom: 10,
    },
  });
