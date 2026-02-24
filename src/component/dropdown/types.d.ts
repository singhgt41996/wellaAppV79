export interface Option {
    label: string;
    value: any; // Adjust type according to your use case
}

// Props for CustomSelectBox component
export interface CustomSelectBoxProps {
    options: T[];
    selectedValue?: T | null;
    onSelect: (value: T) => void;
    labelKey?: keyof T;
    valueKey?: keyof T;
    disable?: boolean = false;
    placeHolder?: string;
    height?: number;
}