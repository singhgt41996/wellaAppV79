import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    button: {
        backgroundColor: 'blue',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 100,
        minHeight: 30,
    },
    buttonText: {
        fontSize: 16,
        color: 'white',
    },
    disabled: {
        opacity: 0.5,
    },
});