import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageView: {
      flex: 1,
      backgroundColor: theme.light,
      padding: 15,
    },
    rewardProduct: {
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 10,
      shadowColor: '#000',
      shadowOffset: {
        width: 4,
        height: 0,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 5,
      borderWidth: 1,
      borderColor: theme.white,
      borderRadius: 8,
    },
    tabs_wrapper: {
      flexDirection: 'row',
    },
    tabs: {
      flex: 1,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.textDark,
      borderRadius: 40,
      margin: 3,
      paddingHorizontal: 8,
    },
    tab_selected: {
      // borderBottomWidth: 3,
      // borderBottomColor: "#000"
      backgroundColor: theme.primaryBackground,
      paddingHorizontal: 5,
      borderRadius: 40,
    },
    tabs_text: {
      textAlign: 'center',
      ...fonts.primaryBold_10,
      color: theme.white,
    },
    selectedText: {
      textAlign: 'center',
      ...fonts.primaryBold_10,
      color: theme.white,
    },
    categoryImg: {
      height: 180,
      width: '100%',
      borderRadius: 10,
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
