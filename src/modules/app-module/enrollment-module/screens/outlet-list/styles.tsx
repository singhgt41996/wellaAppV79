import React from 'react';
import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    page_bgcolor: {
      backgroundColor: theme.tertiaryBackground,
      flex: 1,
    },
    top_view: {
      height: 30,
      backgroundColor: theme.primaryBackground,
    },
    bottom_view: {
      marginTop: -25,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      backgroundColor: theme.secondaryBackground,
      paddingTop: 30,
      paddingHorizontal: 15,
    },
    salon_detail_wrapper: {
      flexDirection: 'row',
      backgroundColor: theme.primaryBackground,
      paddingHorizontal: 10,
      paddingVertical: 15,
      borderRadius: 10,
      // paddingBottom: 100
    },
    salon_detail: {
      width: '33%',
      flexDirection: 'column',
      paddingHorizontal: 20,
    },
    salon_number: {
      color: theme.textSecondary,
      ...fonts.primaryBold_24,
      marginBottom: 5,
    },
    salon_detail_with_border: {
      width: '33%',
      flexDirection: 'column',
      paddingHorizontal: 20,
      borderRightWidth: 0.3,
      borderLeftWidth: 0.3,
      borderColor: theme.dark,
    },
    salon_text: {
      color: theme.textSecondary,
      ...fonts.primaryBold_10,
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
      ...fonts.primaryMedium_14,
      color: theme.primaryBackground,
      textTransform: 'uppercase',
    },
    data_wrapper: {
      padding: 15,
      backgroundColor: theme.tertiaryBackground,
    },
    salon_card: {
      padding: 12,
      backgroundColor: theme.secondaryBackground,
      borderRadius: 7,
      flexDirection: 'row',
      marginBottom: 5,
    },
    salon_name_deatil: {
      width: '90%',
    },
    right_aero: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    salon_name: {
      marginBottom: 4,
      ...fonts.primaryBold_14,
      color: theme.black,
      textTransform: 'capitalize',
    },
    salon_city: {
      fontSize: 12,
      color: theme.textDark,
      marginBottom: 3,
    },
    tabs_text_unselected: {
      textAlign: 'center',
      ...fonts.primaryThin_14,
      color: theme.black,
      textTransform: 'uppercase',
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
    tierWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    tierImage: {
      height: 20,
      width: 20,
      marginRight: 10,
    },
    tierText: {
      color: theme.black,
      ...fonts.primaryThin_14,
    },
  });
