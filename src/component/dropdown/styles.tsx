import { StyleSheet } from "react-native";
import { colors, fonts } from "../../constants";

export const styles = StyleSheet.create({

    container: {
        width: '100%',
    },
    selectBox: {
        borderWidth: 0.2,
        borderColor: '#1e1e1e',
        padding: 10,
        borderRadius: 7,
        backgroundColor: '#fff',
        height: 50,
        alignItems: 'center',
        flexDirection: 'row',
    },
    selectImage: {
        width: '10%',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    selectedText: {
        fontSize: 16,
        color: colors.black,
        width: '90%'
    },
    modalBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContainer: {
        width: '80%',
        backgroundColor: '#fff',
        borderRadius: 10,
        overflow: 'hidden',
        maxHeight: 300,
    },
    option: {
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%'
    },
    selectedOption: {
        // backgroundColor: '#f0f8ff',
    },
    checkIconWrapper: {
        width: 20,
        height: 20,
        backgroundColor: colors.black,
        borderRadius: 30,
        padding: 3
    },
    optionText: {
        // fontSize: 16,
        ...fonts.primaryBold_14,
        color: '#333',
        width: '90%',
        overflow: 'hidden',

    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: '#ccc',
    },
    button: {
        flex: 1,
        padding: 15,
        alignItems: 'center',
        // backgroundColor: '#f5f5f5',
    },
    buttonText: {
        ...fonts.primaryBold_16,
        color: '#000',
    },
});