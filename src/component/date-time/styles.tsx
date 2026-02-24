import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../constants';

export const styles = StyleSheet.create({
    dateInputContainer: {
        marginVertical: 10,
        paddingTop: 10,
        overflow: 'hidden',
    },
    dateInputWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    dateWrapper: {
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        width: '100%',
        height: 50,
        position: 'relative',
        justifyContent: 'center',
        // alignItems: 'center'
    },
    label_wrapper: {
        position: 'absolute',
        top: -10,
        left: 15,
        backgroundColor: '#fff',
        paddingHorizontal: 7,
        color: colors.black,
        ...fonts.primaryThin_12
    },
    dateInputText: {
        fontSize: 16,
        color: '#333',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export const getComponentTextStyle = (disable: boolean) => ({
    color: disable ? colors.textDark : colors.black,
});