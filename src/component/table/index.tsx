// TableComponent.tsx
import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { TableProps } from './types';
import Images from '../../assets'; // Adjust the path to your assets
import Text from '../text';

const TableComponent: React.FC<TableProps> = ({ headers, data, onIconPress, iconColumn }) => {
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
                                                onPress={() => onIconPress(row)}
                                            >
                                                <Image
                                                    source={Images.Png.Delete} // Replace with your icon path
                                                    style={styles.icon}
                                                />
                                            </TouchableOpacity>
                                        ) : null
                                    ) : (
                                        // <Text>{row[header.key] || '-'}</Text>
                                        <Text>{row[header.key]}</Text>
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

const styles = StyleSheet.create({
    tableContainer: {
        flex: 1,
    },
    table: {
        width: '100%',
    },
    row: {
        flexDirection: 'row',
    },
    cell: {
        flex: 1,
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    headerText: {
        fontWeight: 'bold',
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

export default TableComponent;
