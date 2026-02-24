import React, {
  FC,
  forwardRef,
  useState,
  useRef,
  useImperativeHandle,
} from 'react';
import {
  Modal,
  Platform,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import dayjs from 'dayjs';
import {getStyles} from './styles'; // Import styles
import Text from '../../../../../component/text';
import Images from '../../../../../assets';
import moment from 'moment';
import {useAppTheme} from '../../../../../constants/theme';

interface DateInputProps {
  placeholder: string;
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
}

const LedgerDate: FC<DateInputProps> = ({
  placeholder,
  selectedDate,
  onSelectDate,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<Date | null>(selectedDate);
  const dateRef = useRef<any>(null);
  const isDarkMode = useColorScheme() === 'dark';

  const onChangeDate = (event: DateTimePickerEvent, date?: Date) => {
    if (date !== undefined) {
      // Extract month and year from the selected date
      const newDate = new Date(date.getFullYear(), date.getMonth(), 1);
      setSelected(newDate);
    }
  };

  const onChangeAndroidDate = (event: DateTimePickerEvent, date?: Date) => {
    if (event.type === 'set' && date !== undefined) {
      // Extract month and year from the selected date
      // const newDate = new Date(date.getFullYear(), date.getMonth(), 1);
      const newDate = new Date(moment(date).format('YYYY-MM-DD'));
      setVisible(false);
      setSelected(newDate);
      onSelectDate(newDate);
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
        onPress={() => dateRef.current?.show()}>
        <View style={styles.dateWrapper}>
          <Text style={styles.dateInputText}>
            {/* Orders From */}
            {selected ? dayjs(selected).format('MMMM YYYY') : placeholder}{' '}
            <Images.Svg.SelectBox />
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
          value={selected || new Date()}
        />
      )}
      {Platform.OS === 'ios' && (
        <Modal visible={visible} transparent>
          <View style={styles.container}>
            <View
              style={{
                backgroundColor: isDarkMode ? 'black' : 'white',
                padding: 16,
                borderRadius: 6,
              }}>
              <DateTimePicker
                mode="date"
                display="inline"
                maximumDate={new Date()}
                onChange={onChangeDate}
                value={selected || new Date()}
              />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  alignSelf: 'flex-end',
                }}>
                <TouchableOpacity
                  onPress={() => setVisible(false)}
                  style={{marginRight: 16}}>
                  <Text style={{color: isDarkMode ? 'white' : 'black'}}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onNext}>
                  <Text style={{color: isDarkMode ? 'white' : 'black'}}>
                    Ok
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default LedgerDate;
