import {StyleSheet} from 'react-native';
import {fonts, DEFAULT_APP_THEME} from '../../../../../constants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    tableContainer: {
      flex: 1,
    },
    table: {
      width: '100%',
      borderWidth: 0.6,
      borderColor: theme.black,
    },
    row: {
      flexDirection: 'row',
    },
    cell: {
      flex: 1,
      padding: 10,
      // borderBottomWidth: 1,
      // borderBottomColor: '#ddd',
      borderWidth: 0.3,
      borderColor: theme.black,
    },
    headerText: {
      ...fonts.primaryMedium_14,
      color: theme.black,
    },
    cellContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconContainer: {
      padding: 5,
    },
    icon: {
      width: 20,
      height: 20,
    },
  });
