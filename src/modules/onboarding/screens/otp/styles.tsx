import React from 'react';
import {Dimensions, StyleSheet} from 'react-native';
import {colors, fonts, STATIC_THEME} from '../../../../constants';

const {width, height} = Dimensions.get('window');
const theme = STATIC_THEME;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.primaryBackground,
  },
  top_wrapper: {
    backgroundColor: theme.primaryBackground,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    height: '50%',
  },
  bottom_wrapper: {
    backgroundColor: theme.secondaryBackground,
    marginTop: -30,
    paddingTop: 45,
    // paddingBottom: 151,
    paddingBottom: height * 0.15,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 25,
    flex: 1,
  },
  heading: {
    ...fonts.primaryBold_34,
    color: theme.textPrimary,
    marginBottom: 10,
  },
  info_text: {
    ...fonts.primaryRegular_14,
    color: theme.textPrimary,
  },
  input_wrapper: {
    borderColor: theme.inputBorder,
    borderWidth: 1,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: 7,
    marginTop: 15,
    width: '100%',
  },
  country_code: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.textPrimary,
    marginHorizontal: 10,
  },
  input: {
    color: theme.inputText,
    fontSize: 18,
    fontWeight: '600',
    height: 50,
    flex: 1,
  },
  errorText: {
    color: theme.errorColor,
  },
  button_wrapper: {
    marginTop: 15,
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
  resendWrapper: {
    // flexDirection: 'row',
    // flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    ...fonts.primaryBold_14,
    color: colors.textDark,
  },
  button: {
    borderBottomWidth: 1,
    borderColor: theme.accentColor,
  },
  buttonText: {
    ...fonts.primaryBold_14,
    color: theme.accentColor,
    textAlign: 'right',
    marginHorizontal: 5,
  },
});
