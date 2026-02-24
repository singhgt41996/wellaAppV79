import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primaryBackground,
    },
    pageView: {
      backgroundColor: theme.white,
      flex: 1,
      padding: 15,
    },
    headingWrapper: {
      borderColor: theme.borderColor,
      borderBottomWidth: 1,
    },
    heading: {
      ...fonts.primaryBold_30,
      marginVertical: 15,
      color: theme.primaryBackground,
    },
    text: {
      fontSize: 14,
      fontWeight: '400',
    },
    faqWrapper: {
      marginBottom: 10,
      borderBottomWidth: 1,
      borderColor: theme.borderColor,
    },
    questionContainer: {
      padding: 10,
      backgroundColor: theme.secondaryBackground,
      flexDirection: 'row',
      alignItems: 'center',
    },
    question: {
      ...fonts.primaryRegular_16,
      width: '90%',
      color: theme.primaryBackground,
      lineHeight: 25,
    },
    answerContainer: {
      padding: 10,
      backgroundColor: theme.secondaryBackground,
    },
    answer: {
      ...fonts.primaryRegular_16,
      color: theme.primaryBackground,
    },
    webview: {
      flex: 1,
      width: '100%',
      height: 100,
    },
    noDataContainer: {
      paddingTop: 100,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export const tagsStyles = (theme: any) => ({
  h1: {
    ...fonts.primaryRegular_16,
    width: '90%',
    color: theme.primaryBackground,
    lineHeight: 25,
  },
  p: {
    ...fonts.primaryRegular_16,
    width: '90%',
    color: theme.primaryBackground,
    lineHeight: 25,
  },
  li: {
    ...fonts.primaryRegular_16,
    width: '90%',
    color: theme.primaryBackground,
    lineHeight: 25,
  },
});
