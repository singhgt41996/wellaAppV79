import React from 'react';
import {StyleSheet} from 'react-native';
import {colors, fonts, STATIC_THEME} from '../../../../constants';
import {color} from '../../../../constants/colors';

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
    paddingBottom: 131,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 25,
    flex: 1,
  },
  heading: {
    fontSize: 28,
    fontWeight: '600',
  },
  info_text: {
    fontSize: 14,
    fontWeight: '400',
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
    marginBottom: 10,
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
  forgotWrapper: {
    flexDirection: 'row',
    marginTop: 20,
  },
  forgotBtn: {
    width: '50%',
  },
  otpBtn: {
    width: '50%',
  },
  forgotBtnText: {
    textAlign: 'left',
    ...fonts.primaryBold_14,
    color: theme.textLink,
  },
  otpBtnText: {
    textAlign: 'right',
    ...fonts.primaryBold_14,
    color: theme.accentColor,
  },
  errorText: {
    color: theme.errorColor,
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
  },
});
