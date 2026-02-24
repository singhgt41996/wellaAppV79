import React from 'react';
import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.secondaryBackground,
      paddingBottom: 20,
    },
    pageStyle: {
      paddingHorizontal: 25,
    },
    heading: {
      fontSize: 30,
      marginBottom: 10,
      color: theme.primaryBackground,
    },

    button_wrapper: {
      paddingVertical: 20,
    },
    customButton: {
      backgroundColor: theme.primaryBackground,
      marginBottom: 20,
      width: '100%',
      borderRadius: 30,
      height: 50,
    },
    customButtonText: {
      fontSize: 18,
      color: theme.textSecondary,
      fontWeight: '600',
    },

    centeredView: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
      marginTop: 22,
    },
    modalView: {
      margin: 20,
      backgroundColor: theme.secondaryBackground,
      borderRadius: 20,
      padding: 35,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      width: '100%',
    },
    button: {
      borderRadius: 20,
      padding: 10,
      elevation: 2,
    },
    buttonOpen: {
      backgroundColor: '#F194FF',
    },
    buttonClose: {
      backgroundColor: '#2196F3',
    },
    textStyle: {
      color: theme.textSecondary,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    modalText: {
      marginBottom: 15,
      textAlign: 'center',
    },
  });
