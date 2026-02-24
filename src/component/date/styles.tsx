import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    custom_input: {
        borderWidth: 0.2,
        borderColor: '#1e1e1e',
        position: 'relative',
        borderRadius: 7,
        marginBottom: 4,
        marginTop: 20
    },
    container: {
        height: '100%',
        width: '100%',
        backgroundColor: '#00000040',
        justifyContent: 'center',
        alignItems: 'center'
    },

    input_label_wrapper: {
        position: 'absolute',
        top: -10,
        fontSize: 14,
        left: 15,
        backgroundColor: '#fff',
        paddingHorizontal: 7
    },
    date: {
        height: 45,
        paddingHorizontal: 10,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center'
        // backgroundColor: '#fff'

    },
    input_error: {
        color: '#ff0000',
        fontSize: 12
    },
    input_with_button_wrapper: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: 'blue'
    },
    verify_btn: {
        backgroundColor: '#ff0000',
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
    }
});