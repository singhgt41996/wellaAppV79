import {
  FlatList,
  Keyboard,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {changeStatus, getStyles} from './styles';
import {ICustomerChat} from './types';
import {Image} from 'react-native-svg';
import Images from '../../../../../assets';
import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {listTicketData, submitTicketReply} from '../../slice/helpdesk.thunk';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const CustomerChat: React.FC<ICustomerChat> = ({route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [inputData, setInputData] = useState<any>('');
  const dispatch = useDispatch<AppDispatch>();
  const [ticketList, setTicketList] = useState<any>({});
  const routerData: any = route.params;

  useEffect(() => {
    getTicketList();
  }, []);

  const getTicketList = async () => {
    const res: any = await dispatch(listTicketData(routerData?.id));
    console.log(res.payload.data);
    setTicketList(res.payload.data[0]);
  };

  const addNewRequest = async () => {
    console.log(inputData);
    Keyboard.dismiss();
    let payload = {
      user_id: routerData.user_id,
      ticket_id: routerData.id,
      comment: inputData,
    };
    const res = await dispatch(submitTicketReply(payload));
    if (res.payload.data) {
      setInputData('');
      getTicketList();
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Help Desk" isWhite={false} />
      <View style={styles.scrollWrapper}>
        {/* <ScrollView style={styles.scrollWrapper}> */}
        <View style={styles.ticketDetail}>
          <Text style={styles.ticketId}>
            Ticket Id: {ticketList?.ticket_id}
          </Text>
          <Text
            style={[
              styles.status,
              changeStatus(theme, ticketList?.ticket_status),
            ]}>
            {ticketList?.ticket_status_string}
          </Text>
        </View>
        <View style={styles.userCard}>
          <Text style={styles.heading}>{ticketList?.name}</Text>
          <Text style={styles.discription}>{ticketList?.reason}</Text>
          <Text style={styles.discription}>
            {ticketList?.created_date_format}
          </Text>
        </View>
        <FlatList
          data={ticketList?.replies}
          renderItem={({item}) => {
            return (
              <View
                style={
                  item.user_type == 'USER'
                    ? styles.userCard
                    : styles.companyCard
                }>
                <Text style={styles.heading}>
                  {item.user_type == 'USER' ? ticketList?.name : 'Bigcity'}
                </Text>
                <Text style={styles.discription}>{item?.comment}</Text>
                <Text style={styles.discription}>{item?.created_at}</Text>
              </View>
            );
          }}
        />
        <KeyboardAwareScrollView
          style={{flex: 1}}
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={{flexGrow: 1, justifyContent: 'flex-end'}}
          enableOnAndroid={true}
          enableAutomaticScroll={true}
          extraScrollHeight={20}
          keyboardOpeningTime={0}>
          <View style={styles.footerWrapper}>
            {ticketList?.ticket_status != 1 &&
              ticketList?.ticket_status != 3 && (
                <View style={styles.chatInputWrapper}>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      value={inputData}
                      onChangeText={setInputData}
                      allowFontScaling={false}
                    />
                  </View>
                  {inputData !== '' && (
                    <TouchableOpacity
                      style={styles.iconWrapper}
                      onPress={addNewRequest}>
                      <Images.Svg.UpAreo height={40} width={40} />
                    </TouchableOpacity>
                  )}
                </View>
              )}
          </View>
        </KeyboardAwareScrollView>
        {/* </ScrollView> */}
      </View>
    </SafeAreaView>
  );
};

export default CustomerChat;
