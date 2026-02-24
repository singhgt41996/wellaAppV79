import { StyleSheet } from "react-native";
import { colors, fonts } from "../../constants";

export const styles = StyleSheet.create({

    container: {
        width: '100%',
        paddingTop: 20
    },
    selectBox: {
        borderWidth: 0.2,
        borderColor: '#1e1e1e',
        padding: 10,
        borderRadius: 7,
        backgroundColor: '#fff',
        height: 50,
        // justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        flexDirection: 'row',


    },
    selectImage: {
        width: '10%',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    selectLabel: {
        position: 'absolute',
        top: -6,
        left: 20,
        paddingHorizontal: 10,
        backgroundColor: colors.white,
        color: colors.black,
        ...fonts.primaryThin_12
    },
    selectedText: {
        fontSize: 16,
        color: '#333',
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
        // borderBottomWidth: 1,
        // borderBottomColor: '#ccc',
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


export const getComponentStyle = (disable: boolean) => ({
    backgroundColor: disable ? colors.white : colors.white,
    color: disable ? colors.dark : colors.black,
});

export const getComponentTextStyle = (disable: boolean) => ({
    color: disable ? colors.textDark : colors.black,
});