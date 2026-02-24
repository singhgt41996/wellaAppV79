interface DateInputProps {
    placeholder: string;
    label: string;
    selectedDate: Date | null;
    onSelectDate: (date: Date) => void;
}