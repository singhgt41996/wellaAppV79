import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 15,
    },
    heading: {
      ...fonts.primaryBold_24,
      marginBottom: 10,
      color: theme.textPrimary,
    },
    common_heading: {
      ...fonts.primaryMedium_16,
      marginBottom: 7,
      color: theme.black,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.black,
      height: 80,
      borderRadius: 8,
      padding: 10,
      color: theme.textPrimary,
    },
    attchment_wrapper: {
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: theme.black,
      padding: 10,
      borderRadius: 3,
      marginTop: 10,
    },
    attchment_img: {
      width: '10%',
    },
    add_attachment_text: {
      ...fonts.primaryThin_16,
      color: theme.black,
    },
    attchment_selected_wrapper: {
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: 10,
      borderRadius: 3,
      marginTop: 10,
      marginBottom: 10,
    },
    selected_img_wrapper: {
      width: '10%',
    },
    file_text: {
      width: '80%',
      ...fonts.primaryThin_16,
      color: theme.primaryBackground,
    },
    delete_img_wrapper: {
      width: '10%',
      alignContent: 'center',
      justifyContent: 'center',
      alignItems: 'center',
    },
    button_style: {
      backgroundColor: theme.primaryBackground,
      height: 50,
      borderRadius: 8,
      marginVertical: 15,
    },
    button_text_style: {
      color: theme.white,
      ...fonts.primaryBold_18,
    },

    misscall_btn: {
      width: '100%',
      height: 50,
      borderWidth: 1,
      borderColor: theme.success,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: 15,
    },
    misscall_img: {
      marginRight: 30,
    },
    misscall_btn_text: {
      color: theme.black,
      ...fonts.primaryBold_18,
    },

    email: {
      color: theme.primaryBackground,
      ...fonts.primaryThin_14,
      marginBottom: 20,
    },
    query_open_wrapper: {
      borderWidth: 0.5,
      borderColor: theme.success,
      padding: 10,
      borderRadius: 8,
    },
    queryFlex: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      width: '100%',
      marginVertical: 5,
    },
    query_text: {
      ...fonts.primaryThin_14,
      color: theme.black,
      marginLeft: 10,
    },
    query_text_bold: {
      ...fonts.primaryBold_14,
      color: theme.black,
      marginLeft: 10,
    },
    selectWrapper: {
      paddingVertical: 15,
    },
    errorMsg: {
      ...fonts.primaryRegular_12,
      color: theme.error,
      marginVertical: 3,
      marginHorizontal: 5,
    },
  });
