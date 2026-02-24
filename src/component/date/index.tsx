import React, { FC, forwardRef, useState, useImperativeHandle } from 'react';
import { Modal, Platform, TouchableOpacity, View } from 'react-native';
import DateTimePicker, {
    DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { styles } from './styles';
import Text from '../text';

const TimePickerView: FC<any> = forwardRef((
    props: any,
    ref: any
) => {
    const { selectedDate, onSelectTime } = props;
    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState(selectedDate);

    const onChangeDate = (event: DateTimePickerEvent, date?: Date) => {
        if (date !== undefined) {
            setSelected(date);
        }
    };

    const onChangeAndroidDate = (event: DateTimePickerEvent, date?: Date) => {
        if (event.type === 'set' && date !== undefined) {
            setVisible(false);
            onSelectTime(date);
        } else if (event.type === 'dismissed') {
            setVisible(false);
        }
    };

    const onNext = () => {
        onSelectTime(selected);
        setVisible(false);
    };

    useImperativeHandle(ref, () => {
        return {
            show: () => {
                setVisible(true)
            },
            hide: () => {
                setVisible(false)
            }
        }
    })

    if (Platform.OS === 'android') {
        if (visible) {
            return (
                <DateTimePicker
                    mode={'date'}
                    display={'inline'}
                    maximumDate={new Date()}
                    themeVariant={'light'}
                    onChange={onChangeAndroidDate}
                    value={selectedDate}
                />
            );
        }
        return null;
    }

    return (
        <Modal
            visible={visible} transparent>
            <View style={styles.container}>
                <View style={{ backgroundColor: 'white', padding: 16, borderRadius: 6 }}>
                    <DateTimePicker
                        mode={'date'}
                        display={'inline'}
                        maximumDate={new Date()}
                        onChange={onChangeDate}
                        value={selectedDate}
                    />
                    <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end' }}>
                        <TouchableOpacity onPress={() => {
                            setVisible(false)
                        }} style={{ marginRight: 16 }}>
                            <Text >Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={onNext} >
                            <Text >Ok</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
});

export default TimePickerView;