import { StyleSheet } from "react-native";
import { colors, fonts } from "../../constants";


export const styles = StyleSheet.create({
    container: {
        height: 50,
        backgroundColor: colors.white,
        width: '100%',
        flexDirection: 'row',
        borderRadius: 5,
        marginBottom: 10

    },
    iconWrapper: {
        width: '10%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    inputWrapper: {
        width: '90%',
        justifyContent: 'center',
    },
    input: {
        width: '100%',
        height: 50,
        ...fonts.primaryRegular_16,
        color: colors.black
    }
})