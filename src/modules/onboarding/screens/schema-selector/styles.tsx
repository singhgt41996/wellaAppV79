import {StyleSheet} from 'react-native';
import {fonts, STATIC_THEME as theme} from '../../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  title: {
    ...fonts.primaryBold_24,
    color: theme.primaryBackground,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    ...fonts.primaryRegular_16,
    color: theme.textMuted,
    textAlign: 'center',
    marginBottom: 40,
  },
  schemaList: {
    gap: 20,
  },
  schemaCard: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.borderColor,
  },
  logo: {
    width: 70,
    height: 70,
    marginBottom: 16,
    borderRadius: 50,
  },
  schemaName: {
    ...fonts.primaryBold_20,
    color: theme.textPrimary,
    marginBottom: 12,
  },
  colorIndicator: {
    width: 60,
    height: 4,
    borderRadius: 2,
  },
});
