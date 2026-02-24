import React from 'react';
import {StyleSheet} from 'react-native';
import {DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    page_view: {
      flex: 1,
      backgroundColor: theme.white,
    },
    tabs_wrapper: {
      flexDirection: 'row',
    },
    tabs: {
      flex: 1,
      height: 50,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tab_selected: {
      borderBottomWidth: 3,
      borderBottomColor: theme.primaryBackground,
    },
    tabs_text: {
      textAlign: 'center',
      fontSize: 15,
      color: theme.primaryBackground,
    },
  });
