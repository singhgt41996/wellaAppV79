import { StyleSheet } from "react-native";
import { colors, fonts } from "../../constants";

export const styles = StyleSheet.create({
    custom_input: {
        paddingTop: 20
    },
    input_wrapper: {
        borderWidth: 0.2,
        borderColor: '#1e1e1e',
        position: 'relative',
        borderRadius: 5,
        marginBottom: 4,
    },
    input_label_wrapper: {
        position: 'absolute',
        top: -10,
        left: 15,
        backgroundColor: '#fff',
        paddingHorizontal: 7,
        color: colors.black,
        ...fonts.primaryThin_12,
    },
    input: {
        height: 45,
        paddingHorizontal: 10,
        width: '100%',
        color: colors.black,
        // textTransform: 'uppercase',

    },
    clickInput: {
        height: 45,
        paddingHorizontal: 10,
        width: '100%',
        justifyContent: 'center',
    },
    input_error: {
        color: '#ff0000',
        fontSize: 12
    },
    input_with_button_wrapper: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    verify_btn: {
        backgroundColor: '#00A752',
        height: 25,
        paddingHorizontal: 10,
        borderRadius: 4,
        justifyContent: 'center',
        alignContent: 'center',
        position: 'absolute',
        right: 10
    },
    verify_btn_text: {
        color: '#fff',
        fontSize: 14
    },
    verifed_btn: {
        backgroundColor: '#fff',
        height: 25,
        paddingHorizontal: 10,
        borderRadius: 4,
        justifyContent: 'center',
        alignContent: 'center',
        position: 'absolute',
        right: 10
    },
    veried_btn_text: {
        color: '#00A752',
        ...fonts.primaryBold_12
    }
});

export const getComponentStyle = (disable: boolean) => ({
    backgroundColor: disable ? colors.white : colors.white,
    color: disable ? colors.dark : colors.black,
});

export const getComponentTextStyle = (disable: boolean) => ({
    color: disable ? colors.textDark : colors.black,
});