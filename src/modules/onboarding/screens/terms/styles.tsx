import {Dimensions, StyleSheet} from 'react-native';
import {colors, fonts, STATIC_THEME} from '../../../../constants';

const {width, height} = Dimensions.get('window');
const theme = STATIC_THEME;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.primaryBackground,
  },
  pageView: {
    flex: 1,
    backgroundColor: theme.secondaryBackground,
  },
  data_wrapper: {
    padding: 15,
    // flex: 1,
    backgroundColor: theme.secondaryBackground,
    height: '100%',
    paddingBottom: 50,
  },
  heading: {
    ...fonts.primaryBold_30,
    fontWeight: '600',
    marginVertical: 10,
    color: theme.textPrimary,
  },
  text: {
    fontSize: 14,
    fontWeight: '400',
  },
  webview: {
    // flex: 1,
    // width: '100%',
    height: height * 0.79,
    // overflow: 'scroll'
  },
  customButton: {
    backgroundColor: theme.buttonPrimary,
    marginBottom: 20,
    width: '100%',
    borderRadius: 8,
    height: 50,
  },
  customButtonText: {
    fontSize: 18,
    color: theme.buttonPrimaryText,
    fontWeight: '600',
  },

  acceptWrapper: {
    flexDirection: 'row',
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkWrapper: {
    width: '15%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkBox: {
    height: 20,
    width: 20,
    borderWidth: 1,
    borderColor: theme.checkboxBorder,
    backgroundColor: theme.checkboxInactive,
    borderRadius: 50,
  },
  selectedCheckBox: {
    height: 20,
    width: 20,
    borderWidth: 1,
    borderColor: theme.checkboxBorder,
    backgroundColor: theme.checkboxActive,
    borderRadius: 50,
  },
  termsText: {
    width: '85%',
    color: theme.textPrimary,
    ...fonts.primaryMedium_18,
  },
});
