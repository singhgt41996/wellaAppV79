import {Dimensions, StyleSheet} from 'react-native';
import {DEFAULT_APP_THEME} from '../../../../../constants';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.white,
    },
    pageView: {
      flex: 1,
      backgroundColor: theme.white,
      justifyContent: 'center',
      alignItems: 'center',
    },
    image: {
      width: '95%',
      height: '100%',
      objectFit: 'contain',
    },
  });
