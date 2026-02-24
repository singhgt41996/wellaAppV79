import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    tableContainer: {
        flex: 1,
    },
    table: {
        borderWidth: 1,
        borderColor: '#ddd',
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    cell: {
        flex: 1,
        padding: 10,
        borderRightWidth: 1,
        borderRightColor: '#ddd',
        justifyContent: 'center',
    },
    cellContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerText: {
        fontWeight: 'bold',
    },
    iconContainer: {
        padding: 5,
    },
    icon: {
        width: 20,
        height: 20,
    },
});