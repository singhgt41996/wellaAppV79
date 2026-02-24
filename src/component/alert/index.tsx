import { Alert, AlertButton } from 'react-native';

interface ErrorOptions {
    title?: string;
    message: string;
    onAction?: () => void;
    onCancelAction?: () => void;
    cancelBtnText?: string;
    actionBtnText?: string;
    noButton?: boolean
}

const showAlert = ({ title = 'Error', message, onAction, onCancelAction, cancelBtnText = 'Cancel', actionBtnText = 'OK', noButton = false }: ErrorOptions) => {
    const buttons: AlertButton[] = [];

    if (onAction) {
        buttons.push({ text: actionBtnText, onPress: onAction });
    }
    if (onCancelAction) {
        buttons.push({ text: cancelBtnText, onPress: onCancelAction });
    }
    else if (!noButton) {
        buttons.push({ text: cancelBtnText, style: 'cancel' })
    }


    Alert.alert(
        title,
        message,
        buttons
    );
};

export default showAlert;
