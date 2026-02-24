import {StyleSheet} from 'react-native';
import {colors, fonts, STATIC_THEME} from '../../../../constants';

const theme = STATIC_THEME;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.secondaryBackground,
  },
  pageView: {
    padding: 15,
  },
  imgWrapper: {
    paddingVertical: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headingWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '75%',
    margin: 'auto',
    paddingVertical: 20,
  },
  heading: {
    textAlign: 'center',
    ...fonts.primaryMedium_20,
    color: theme.textPrimary,
    marginBottom: 10,
  },
  infoText: {
    textAlign: 'center',
    ...fonts.primaryThin_14,
    color: theme.textMuted,
    marginBottom: 10,
  },
  buttonWrapper: {
    backgroundColor: theme.buttonPrimary,
    height: 50,
    borderRadius: 5,
  },
  textWrapper: {
    ...fonts.primaryMedium_16,
  },
});

export default styles;
