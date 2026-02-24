import React from 'react';
import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.secondaryBackground,
    },
    img_wrapper: {
      paddingVertical: '15%',
    },
    userImgWrapper: {
      position: 'relative',
      width: 80,
      height: 80,
      margin: 'auto',
      marginBottom: 15,
    },
    user_img: {
      height: 80,
      width: 80,
      borderRadius: 50,
    },
    editIcon: {
      position: 'absolute',
      top: 40,
      right: 0,
    },
    name: {
      textAlign: 'center',
      ...fonts.primaryBold_16,
      color: theme.black,
      textTransform: 'capitalize',
      marginBottom: 7,
    },
    mobile_no: {
      textAlign: 'center',
      ...fonts.primaryBold_16,
      color: theme.black,
    },
    menu_wrapper: {
      flexDirection: 'row',
      paddingHorizontal: 15,
      paddingVertical: 10,
      alignItems: 'center',
    },
    menu_text: {
      ...fonts.primaryMedium_16,
      fontWeight: '500',
      color: theme.black,
      width: '90%',
    },
    right_aero: {
      justifyContent: 'center',
      alignContent: 'center',
    },
  });
