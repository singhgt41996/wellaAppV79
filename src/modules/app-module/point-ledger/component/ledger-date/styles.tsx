import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    dateInputContainer: {
      // marginVertical: 10,
      // paddingTop: 10,
      overflow: 'hidden',
    },
    dateInputWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    dateWrapper: {
      // paddingHorizontal: 12,
      // borderWidth: 1,
      // borderColor: '#ccc',
      // borderRadius: 6,
      width: '100%',
      height: 50,
      position: 'relative',
      justifyContent: 'center',
      // alignItems: 'center'
    },
    // label_wrapper: {
    //     position: 'absolute',
    //     top: -10,
    //     left: 15,
    //     backgroundColor: '#fff',
    //     paddingHorizontal: 7,
    //     color: theme.primaryBackground,
    //     ...fonts.primaryThin_12
    // },
    dateInputText: {
      ...fonts.primaryRegular_11,
      color: '#000',
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
