import React from "react";
import { StyleSheet } from "react-native";
import { colors, fonts } from "../../constants";


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        marginBottom: 20,

    },
    modalAlign: {
        flex: 1,
        justifyContent: 'flex-end',
        // alignItems: 'center',
        // marginTop: 22,
    },
    modalContiner: {
        flex: 1,
        position: 'relative',
        backgroundColor: 'rgba(0,0,0,0.8)'
    },
    modalView: {
        backgroundColor: '#000',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 15,
        // alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 10,
            height: 0,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: '100%',
        position: 'absolute',
        bottom: 0,
        paddingVertical: 30
    },
    closeButtonWrapper: {
        alignItems: 'flex-end',
        padding: 10
    },
    closeBtn: {
        width: 20,
        height: 20
    },
    heading: {
        ...fonts.primaryBold_30,
        textAlign: 'center',
        marginVertical: 10,
        color: '#fff',
        marginBottom: 20
    },
    headingWrapper: {
        paddingHorizontal: 20,
        paddingVertical: 20
    },
    info_text: {
        textAlign: 'center',
        ...fonts.primaryMedium_16,
        lineHeight: 25,
        marginVertical: 10,
        color: '#fff',
        marginBottom: 30,
        paddingHorizontal: 30
    },
    buttonStyle: {
        height: 50,
        width: '100%',
        backgroundColor: colors.white,

    },
    textStyle: {
        color: colors.black,
        ...fonts.primaryMedium_18
    }

})