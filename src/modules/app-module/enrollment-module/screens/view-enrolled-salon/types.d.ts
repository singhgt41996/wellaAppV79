import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { IAuthStackParams } from "../../../../navigation/auth-stack/types";

export type IViewEnrolledSalon = NativeStackScreenProps<IAuthStackParam, 'ViewEnrolledSalon'>;


export interface ModalProps {
    modalVisible: boolean | undefined
}