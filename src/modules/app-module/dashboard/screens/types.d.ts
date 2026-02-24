import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { IAppStackParams } from "../../../../navigation/app-stack/types";

export type IDashboard = NativeStackScreenProps<IAppStackParams, 'Dashboard'>;

export interface Option {
    label: string;
    value: any; // Adjust type according to your use case
}