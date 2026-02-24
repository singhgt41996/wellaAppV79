import {Dimensions, StyleSheet} from 'react-native';
import {DEFAULT_APP_THEME} from '../../../../../constants';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageView: {
      flex: 1,
      backgroundColor: theme.white,
      justifyContent: 'center',
      alignItems: 'center',
    },
    image: {
      // transform: [{ rotate: '90deg' }],
      // height: windowWidth * 0.9, // 50% of screen height
      // width: windowHeight * 0.8,   // 75% of screen width
      width: '95%',
      height: 280,
      objectFit: 'contain',
    },
  });
