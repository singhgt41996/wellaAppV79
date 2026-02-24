import React, {useState} from 'react';
import {
  View,
  TextInput,
  Button,
  Pressable,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  ImageBackground,
  TextBase,
} from 'react-native';
import {getStyles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';

import {ICustometService} from './types';
import CustomHeader from '../../../../../component/header';
import CustomButton from '../../../../../component/button';
import RaiseNewTicket from '../../component/raise-ticket';
import TrackTicket from '../../component/track-ticket';
import {ICustomerChat} from '../customer-chat/types';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const CustomerService: React.FC<ICustometService> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [selectTab, SetSelectTab] = useState('newTicket');

  const trackTicker = (value: any) => {
    console.log(value);
    // if(value?.ticket_status== 3){
    //     return
    // }
    navigation.navigate('CustomerChat', {...value});
  };

  const replyTicket = (value: any) => {
    console.log(value);
    SetSelectTab('trackTicket');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="Help Desk" isWhite={false} />
      <ScrollView style={styles.page_view}>
        <View style={styles.tabs_wrapper}>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'newTicket' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('newTicket')}>
            <Text style={styles.tabs_text}>Raise New Ticket</Text>
          </Pressable>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'trackTicket' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('trackTicket')}>
            <Text style={styles.tabs_text}>Track Ticket</Text>
          </Pressable>
        </View>
        {selectTab == 'newTicket' ? (
          <RaiseNewTicket onPress={replyTicket} />
        ) : (
          <TrackTicket onPress={trackTicker} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default CustomerService;
