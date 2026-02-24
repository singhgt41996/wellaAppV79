import { StyleSheet } from "react-native";
import { colors, fonts } from "../../constants";

export const styles = StyleSheet.create({
    notification: {
        position: 'absolute',
        left: '4%',
        right: '4%',
        backgroundColor: '#1F2123',
        padding: 10,
        zIndex: 1000,
        width: '92%',
        borderRadius: 7,
        borderWidth: 0.2,
        borderColor: colors.dark,
        flexDirection: 'row'
    },
    logoWrapper: {
        width: '15%',
        justifyContent: 'center',
        alignItems: 'flex-start'
    },
    infoWrapper: {
        width: '85%'
    },
    heading: {
        color: 'white',
        ...fonts.primaryBold_18,
        textAlign: 'left',
        marginBottom: 6
    },

    text: {
        color: 'white',
        textAlign: 'left',
        ...fonts.primaryRegular_14

    },
});