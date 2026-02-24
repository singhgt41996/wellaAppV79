import {Dimensions, StyleSheet} from 'react-native';
import {colors, fonts, STATIC_THEME} from '../../../../constants';

const {width, height} = Dimensions.get('window');
const theme = STATIC_THEME;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.secondaryBackground,
    flex: 1,
  },
  pageView: {
    padding: 15,
    flex: 1,
  },
  title: {
    ...fonts.primaryMedium_16,
    color: theme.textPrimary,
    marginBottom: 13,
  },
  infoText: {
    ...fonts.primaryThin_12,
    color: theme.textMuted,
    marginBottom: 13,
  },
  inputWrapper: {
    paddingVertical: 10,
  },
  inputLabel: {
    ...fonts.primaryThin_12,
    color: theme.textPrimary,
    marginBottom: 13,
  },
  input: {
    height: 0,
    opacity: 0,

    // borderWidth: 1,
    // borderColor: colors.border,
    // paddingVertical: 5,
    // paddingHorizontal: 10,
    // borderRadius: 10,
  },
  buttonWrapper: {
    backgroundColor: theme.buttonPrimary,
    height: 50,
    borderRadius: 5,
    marginTop: 15,
  },
  buttonText: {
    ...fonts.primaryMedium_16,
  },
  resendWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  resendText: {
    ...fonts.primaryRegular_14,
    color: theme.textMuted,
  },
  resendBtn: {},
  resendBtnText: {
    ...fonts.primaryRegular_14,
    color: theme.textLink,
    marginLeft: 10,
  },
  otpDisplayWrapper: {
    flexDirection: 'row',
  },
  otpBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: theme.inputBorderLight,
    margin: 6,
    borderRadius: 6,
  },
  selectedOtpBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: theme.accentColor,
    margin: 6,
    borderRadius: 6,
  },
  otpText: {
    ...fonts.primaryMedium_18,
  },
  errorWrapper: {
    marginTop: 5,
  },
  eroorText: {
    ...fonts.primaryThin_12,
    color: colors.danger,
  },
});

export default styles;
