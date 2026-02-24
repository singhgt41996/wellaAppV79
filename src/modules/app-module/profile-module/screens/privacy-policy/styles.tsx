import {Dimensions, StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

const {width, height} = Dimensions.get('window');
export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    data_wrapper: {
      paddingHorizontal: 15,
      backgroundColor: theme.secondaryBackground,
      height: '100%',
      flex: 1,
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

    pageView: {
      flex: 1,
      backgroundColor: theme.white,
      paddingHorizontal: 16,
    },
  });
