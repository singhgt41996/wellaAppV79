import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { IAuthStackParams } from "../../../../navigation/auth-stack/types";

export interface ModalProps {
    modalVisible: boolean | undefined,
    onCloseModal: (option: Option) => void,
    modalProps?: any | object
}