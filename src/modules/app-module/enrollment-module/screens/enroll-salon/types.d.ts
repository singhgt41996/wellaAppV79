import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { IAuthStackParams } from "../../../../navigation/auth-stack/types";

export type IEnrollSalon = NativeStackScreenProps<IAuthStackParam, 'EnrollSalon'>;


export interface ModalProps {
    modalVisible: boolean | undefined
}