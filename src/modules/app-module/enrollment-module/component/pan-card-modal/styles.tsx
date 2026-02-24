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
    },
    modalContiner: {
      flex: 1,
      position: 'relative',
      backgroundColor: theme.modalOverlay,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    },
    modalView: {
      backgroundColor: theme.secondaryBackground,
      borderRadius: 20,
      padding: 25,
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
      borderWidth: 0.53,
      borderColor: theme.textDark,
      position: 'absolute',
      bottom: 0,
    },
    buttonWrapper: {
      flexDirection: 'row',
      marginTop: 20,
      marginBottom: 10,
    },
    customButton: {
      backgroundColor: '#00A752',
      marginBottom: 20,
      width: '48%',
      borderRadius: 6,
      height: 50,
      margin: '1%',
    },
    customButtonText: {
      fontSize: 18,
      color: 'white',
      fontWeight: '600',
    },
    cancelButton: {
      backgroundColor: '#fff',
      borderWidth: 1,
      borderBlockColor: '#000',
      marginBottom: 20,
      width: '48%',
      borderRadius: 6,
      height: 50,
      margin: '1%',
    },
    cancelButtonText: {
      fontSize: 18,
      color: '#000',
      fontWeight: '600',
    },

    heading: {
      ...fonts.primaryBold_24,
      textAlign: 'left',
      marginVertical: 20,
      color: theme.primaryBackground,
    },
  });
