import React, { FC, forwardRef, useState, useRef, useImperativeHandle } from 'react';
import { Modal, Platform, TouchableOpacity, useColorScheme, View } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import dayjs from 'dayjs';
import { getComponentTextStyle, styles } from './styles'; // Import styles
import Text from '../text';

interface DateInputProps {
    placeholder: string;
    label: string;
    selectedDate: Date | null;
    onSelectDate: (date: Date) => void;
    disabled?: boolean
}

const DateInputWithPicker: FC<DateInputProps> = ({ placeholder, label, selectedDate, onSelectDate, disabled = false }) => {
    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState<Date | null>(selectedDate);
    const dateRef = useRef<any>();
    const isDarkMode = useColorScheme() === 'dark';

    const onChangeDate = (event: DateTimePickerEvent, date?: Date) => {
        if (date !== undefined) {
            setSelected(date);
        }
    };

    const onChangeAndroidDate = (event: DateTimePickerEvent, date?: Date) => {
        console.log('OnChangeAndroidDate:: ', event.type, date);
        if (event.type === 'set' && date !== undefined) {
            setVisible(false);
            onSelectDate(date);
        } else if (event.type === 'dismissed') {
            setVisible(false);
        }
    };

    const onNext = () => {
        onSelectDate(selected || new Date());
        setVisible(false);
    };

    useImperativeHandle(dateRef, () => ({
        show: () => setVisible(true),
        hide: () => setVisible(false),
    }));

    return (
        <View style={styles.dateInputContainer}>
            <TouchableOpacity
                style={styles.dateInputWrapper}
                onPress={() => dateRef.current?.show()}
                disabled={disabled}
            >
                <View style={styles.dateWrapper}>
                    <Text style={styles.label_wrapper}>
                        {label}
                    </Text>

                    <Text style={[styles.dateInputText, getComponentTextStyle(disabled)]}>
                        {selectedDate ? dayjs(selectedDate).format('DD-MM-YYYY') : placeholder}
                    </Text>
                </View>
            </TouchableOpacity>
            {Platform.OS === 'android' && visible && (
                <DateTimePicker
                    mode="date"
                    display="inline"
                    maximumDate={new Date()}
                    themeVariant="light"
                    onChange={onChangeAndroidDate}
                    value={selected || new Date()} // Use current date if selected is null
                />
            )}
            {Platform.OS === 'ios' && (
                <Modal visible={visible} transparent>
                    <View style={styles.container}>
                        <View style={{ backgroundColor: isDarkMode ? 'black' : 'white', padding: 16, borderRadius: 6 }}>
                            <DateTimePicker
                                mode="date"
                                display="inline"
                                maximumDate={new Date()}
                                onChange={onChangeDate}
                                value={selected || new Date()} // Use current date if selected is null
                            />
                            <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end' }}>
                                <TouchableOpacity
                                    onPress={() => setVisible(false)}
                                    style={{ marginRight: 16 }}
                                >
                                    <Text style={{ color: isDarkMode ? 'white' : 'black' }}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={onNext}>
                                    <Text style={{ color: isDarkMode ? 'white' : 'black' }}>Ok</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            )}
        </View>
    );
};

export default DateInputWithPicker;
