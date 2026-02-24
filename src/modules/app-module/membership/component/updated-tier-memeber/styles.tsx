import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    gold_membership_tile: {
      flexDirection: 'row',
      backgroundColor: theme.darkBackground,
      marginVertical: 10,
      borderRadius: 10,
      padding: 6,
    },
    membership_img_wrapper: {
      // width: '18%',
      backgroundColor: theme.primaryBackground,
      justifyContent: 'center',
      alignItems: 'center',
      height: 50,
      width: 50,
      borderRadius: 50,
    },
    membership_text_wrapper: {
      width: '80%',
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: 15,
      flexWrap: 'wrap',
      alignContent: 'center',
    },
    membership_amount: {
      color: '#30D668',
      ...fonts.primaryBold_12,
      fontStyle: 'italic',
      marginHorizontal: 5,
      paddingHorizontal: 10,
    },
    membership_text: {
      color: theme.white,
      fontStyle: 'italic',
      ...fonts.primaryBold_12,
      lineHeight: 15,
    },
    img: {
      height: 40,
      width: 40,
    },
  });
