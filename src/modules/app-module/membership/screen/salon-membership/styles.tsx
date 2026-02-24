import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.primaryBackground,
      flex: 1,
      paddingHorizontal: 15,
    },
    membershipWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      width: '100%',
    },
    userDetail: {
      position: 'absolute',
      bottom: 25,
      left: 25,
    },
    name: {
      color: theme.white,
      ...fonts.primaryBold_18,
      marginBottom: 5,
      textTransform: 'capitalize',
    },
    tierName: {
      color: theme.white,
      ...fonts.primaryThin_14,
    },
    tierWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 20,
    },
    tier: {
      justifyContent: 'center',
      alignItems: 'center',
      width: '25%',
    },
    tierImgWrapper: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    tierTitle: {
      color: theme.white,
      marginRight: 4,
      ...fonts.primaryBold_12,
    },
    starImg: {
      width: 50,
      height: 50,
      marginBottom: 20,
      // borderWidth: 3,
      // borderColor: '#fff',
      // borderRadius: 50
    },
    valueWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 30,
    },
    value: {
      color: theme.white,
      ...fonts.primaryBold_28,
      marginBottom: 3,
    },
    valueText: {
      color: theme.light,
      ...fonts.primaryThin_14,
    },
    infoWrapper: {
      backgroundColor: theme.darkBackground,
      marginVertical: 30,
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 5,
    },
    infoText: {
      color: theme.white,
      ...fonts.primaryThin_14,
      lineHeight: 18,
    },
    progressWrapper: {
      flexDirection: 'row',
      marginVertical: 30,
      width: '90%',
      alignSelf: 'center',
    },
    progress: {
      flexDirection: 'row',
      width: '25%',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    checkBox: {
      backgroundColor: 'theme.accentTeal',
      height: 20,
      width: 20,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
    },
    leftBorder: {
      flex: 2,
      height: 2,
      backgroundColor: 'theme.accentTeal',
    },
    rightBorder: {
      flex: 2,
      height: 2,
      backgroundColor: 'theme.accentTeal',
    },
    unselectCheckBox: {
      backgroundColor: '#D0D7DF',
      height: 20,
      width: 20,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
    },
    unselectLeftBorder: {
      flex: 2,
      height: 2,
      backgroundColor: '#D0D7DF',
    },
    unselectRightBorder: {
      flex: 2,
      height: 2,
      backgroundColor: '#D0D7DF',
    },
    blankBorder: {
      flex: 1,
    },
    cardStyle: {
      height: 219,
      width: '100%',
      // width: 20,
      objectFit: 'fill',
    },
    infoIcon: {
      position: 'absolute',
      bottom: 20,
      right: 17,
    },
  });
