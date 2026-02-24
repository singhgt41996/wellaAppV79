import { StyleSheet } from "react-native";
import { colors, fonts } from "../../constants";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    imgWrapper: {

    },
    text: {
        ...fonts.primaryBold_16,
        color: colors.black,
        marginTop: 20
    }
})

export default styles