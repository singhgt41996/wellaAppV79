import {Dimensions, StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';
const {width, height} = Dimensions.get('window');

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageView: {
      flex: 1,
      backgroundColor: theme.secondaryBackground,
    },
    data_wrapper: {
      padding: 15,
      // flex: 1,
      backgroundColor: theme.secondaryBackground,
      height: '100%',
      paddingBottom: 50,
    },
    heading: {
      ...fonts.primaryBold_30,
      fontWeight: '600',
      marginVertical: 10,
      color: theme.primaryBackground,
    },
    text: {
      fontSize: 14,
      fontWeight: '400',
    },
    webview: {
      // flex: 1,
      // width: '100%',
      height: height * 0.79,
      // overflow: 'scroll'
    },
  });
