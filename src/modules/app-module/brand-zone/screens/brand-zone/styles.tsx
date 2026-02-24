import {Dimensions, StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';
const {width, height} = Dimensions.get('window');

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    page_view: {
      backgroundColor: theme.white,
    },
    top_wrapper: {
      height: 30,
      backgroundColor: theme.primaryBackground,
    },
    bottom_wrapper: {
      marginTop: -30,
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      backgroundColor: theme.white,
    },
    tabs_wrapper: {
      flexDirection: 'row',
      // backgroundColor: theme.white
    },
    tabs: {
      flex: 1,
      height: 50,
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomWidth: 0.5,
      borderColor: theme.primaryBackground,
    },
    tab_selected: {
      borderBottomWidth: 3,
      borderBottomColor: theme.primaryBackground,
      color: theme.primaryBackground,
    },
    tabs_text: {
      textAlign: 'center',
      fontSize: 15,
      color: theme.primaryBackground,
    },
    news_tile: {
      flexDirection: 'row',
      padding: 10,
    },
    news_img_wrapper: {
      width: '30%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    thmbnil: {
      height: 90,
      width: 90,
      // backgroundColor: '#f1f2f3',
      borderRadius: 10,
    },
    news_text_wrapper: {
      width: '70%',
      justifyContent: 'center',
    },
    news_date: {
      width: '90%',
      marginBottom: 5,
      ...fonts.primaryBold_14,
      color: theme.textDark,
    },
    news_text: {
      width: '98%',
      ...fonts.primaryBold_16,
      color: theme.primaryBackground,
    },
    brand_wrapper: {
      marginVertical: 20,
      marginHorizontal: 10,
      position: 'relative',
    },
    scrollBrandName: {
      position: 'absolute',
      bottom: 20,
      left: 20,
      color: theme.white,
      ...fonts.primaryBold_16,
      width: '90%',
    },
    scrollDate: {
      position: 'absolute',
      top: 20,
      left: 20,
      color: theme.white,
      ...fonts.primaryBold_12,
    },
    slideImg: {
      height: width * 0.75,
      width: width * 0.75,
      borderRadius: 25,
    },
    webview: {},
    lableWrapper: {
      paddingTop: 20,
      paddingHorizontal: 25,
      paddingBottom: 10,
    },
    lableText: {
      ...fonts.primaryBold_18,
      color: theme.textDark,
      fontStyle: 'italic',
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
