import {StyleSheet} from 'react-native';
import {DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.primaryBackground,
      flex: 1,
    },
    videoContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
    },
    video: {
      flex: 1,
      width: '100%',
    },
  });
