import {StyleSheet} from 'react-native';
import {colors, fonts, STATIC_THEME} from '../../../../constants';

const theme = STATIC_THEME;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.secondaryBackground,
    flex: 1,
  },
  pageView: {
    padding: 15,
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
    height: 50,
    borderWidth: 1,
    borderColor: theme.inputBorderLight,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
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
});

export default styles;
