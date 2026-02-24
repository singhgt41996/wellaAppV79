// TableComponent.tsx
import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import {TableProps} from './types';
import Images from '../../../../../assets';
import {getStyles} from './styles';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';
// Adjust the path to your assets

const RewardTableComponent: React.FC<TableProps> = ({
  headers,
  data,
  onIconPress,
  iconColumn,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  return (
    <ScrollView style={styles.tableContainer}>
      <View style={styles.table}>
        {/* Render Table Header */}
        <View style={styles.row}>
          {headers.map((header, index) => (
            <View key={index} style={styles.cell}>
              <Text style={styles.headerText}>{header.value}</Text>
            </View>
          ))}
        </View>

        {/* Render Table Rows */}
        {data.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {headers.map((header, headerIndex) => (
              <View key={headerIndex} style={styles.cell}>
                <View style={styles.cellContent}>
                  {iconColumn === headerIndex ? (
                    onIconPress ? (
                      <TouchableOpacity
                        style={styles.iconContainer}
                        onPress={() => onIconPress(row)}>
                        <Image
                          source={Images.Png.Delete} // Replace with your icon path
                          style={styles.icon}
                        />
                      </TouchableOpacity>
                    ) : null
                  ) : (
                    // <Text>{row[header.key] || '-'}</Text>
                    <Text style={styles.headerText}>{row[header.key]}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default RewardTableComponent;
