import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {},

    imgWrapper: {
      paddingTop: 20,
    },
    imgText: {
      ...fonts.primaryThin_12,
      color: theme.black,
    },
    captuerImag: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.dark,
      padding: 10,
      marginVertical: 10,
      borderRadius: 8,
    },
    userImg: {
      width: 70,
      height: 70,
    },
    selectedImageWraper: {
      flexDirection: 'row',
      padding: 10,
      borderWidth: 1,
      borderColor: theme.success,
      marginVertical: 15,
    },
    imgDeatilWrapper: {
      flexDirection: 'row',
      width: '80%',
      alignItems: 'center',
      paddingHorizontal: 5,
    },
    fileIcon: {},
    imgNameWrapper: {
      paddingLeft: 10,
    },
    imgName: {
      ...fonts.primaryBold_14,
      color: theme.black,
      marginBottom: 3,
    },
    imgSize: {
      ...fonts.primaryRegular_12,
      color: theme.textDark,
    },
    closeWrapper: {
      width: '20%',
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    closeImg: {
      height: 20,
    },
    viewText: {
      ...fonts.primaryBold_12,
      color: theme.success,
    },
  });
