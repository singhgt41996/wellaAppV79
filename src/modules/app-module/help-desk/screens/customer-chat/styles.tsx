import {Dimensions, StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';
const {width, height} = Dimensions.get('window');
export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    scrollWrapper: {
      // height: height * 0.75,
      flex: 1,
      backgroundColor: theme.white,
      paddingHorizontal: 15,
      paddingVertical: 20,
    },
    pageView: {
      flex: 1,
    },
    userCard: {
      backgroundColor: theme.dark,
      width: '90%',
      padding: 10,
      borderRadius: 7,
      marginBottom: 15,
    },
    companyCard: {
      backgroundColor: theme.textDark,
      width: '90%',
      padding: 10,
      borderRadius: 7,
      alignSelf: 'flex-end',
      marginBottom: 15,
    },
    heading: {
      ...fonts.primaryBold_16,
      color: theme.primaryBackground,
      marginBottom: 5,
      textTransform: 'capitalize',
    },
    discription: {
      ...fonts.primaryRegular_14,
      color: theme.primaryBackground,
      marginBottom: 5,
    },
    footerWrapper: {
      // height: height * 0.20,
      // justifyContent: 'flex-start',

      flex: 1,
      position: 'absolute',
      bottom: 30,
      left: 16,
      right: 16,
      alignItems: 'center',
      backgroundColor: theme.white,
      justifyContent: 'center',
    },
    chatInputWrapper: {
      width: '100%',
      borderWidth: 1,
      borderColor: theme.primaryBackground,
      flexDirection: 'row',
      borderRadius: 50,
      backgroundColor: theme.white,
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    inputWrapper: {
      width: '90%',
      height: 50,
      position: 'relative',
    },
    input: {
      height: 50,
      ...fonts.primaryBold_16,
      color: theme.primaryBackground,
      paddingHorizontal: 10,
    },
    iconWrapper: {
      width: 40,
      backgroundColor: theme.primaryBackground,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 40,
      height: 40,
      alignSelf: 'center',
      position: 'absolute',
      right: 6,
    },
    ticketDetail: {
      flexDirection: 'row',
      paddingVertical: 10,
      paddingHorizontal: 5,
    },
    ticketId: {
      flex: 1,
      ...fonts.primaryBold_14,
      color: theme.primaryBackground,
    },
    status: {
      flex: 1,
      textAlign: 'right',
      ...fonts.primaryBold_14,
      color: theme.primaryBackground,
    },
  });

export const changeStatus = (theme: any, status: number) => {
  if (status == 0) {
    return {color: theme.error};
  } else if (status == 1) {
    return {color: theme.success};
  } else if (status == 2) {
    return {color: theme.error};
  } else if (status == 3) {
    return {color: theme.error};
  }
};
