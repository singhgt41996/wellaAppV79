import {Dimensions, StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
      marginBottom: 30,
    },
    pageView: {
      flex: 1,
      backgroundColor: theme.light,
      paddingHorizontal: 15,
    },
    imgWrapper: {
      width: '100%',
      paddingVertical: 30,
    },
    img: {
      width: '100%',
      height: 200,
      borderRadius: 10,
      objectFit: 'contain',
      // backgroundColor: theme.white
    },
    productName: {
      ...fonts.primaryMedium_18,
      color: theme.black,
      marginBottom: 10,
    },
    generalHeading: {
      ...fonts.primaryBold_18,
      color: theme.black,
      marginBottom: 5,
    },
    commonHtmlWrapper: {
      paddingVertical: 10,
    },
    buttonWrapper: {
      color: theme.black,
      marginTop: 20,
      backgroundColor: theme.light,
      position: 'absolute',
      width: '100%',
      bottom: 0,
      paddingHorizontal: 16,
    },
    button: {
      backgroundColor: theme.primaryBackground,
      height: 50,
      marginBottom: 10,
    },
    buttonText: {
      ...fonts.primaryBold_16,
      color: theme.white,
    },
    webview: {
      flex: 1,
      width: Dimensions.get('window').width,
    },
    pb200: {
      marginBottom: 150,
    },
  });

export const getTagsStyles = (theme: any) => ({
  h1: {
    ...fonts.primaryRegular_16,
    width: '90%',
    color: theme.black,
  },
  p: {
    ...fonts.primaryRegular_16,
    width: '90%',
    color: theme.black,
    marginBottom: 0,
  },
  li: {
    ...fonts.primaryRegular_16,
    width: '90%',
    color: theme.black,
  },
  div: {
    color: theme.black,
  },
});
