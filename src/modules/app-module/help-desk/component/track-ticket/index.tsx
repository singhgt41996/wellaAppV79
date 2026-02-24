import {FlatList, Pressable, View} from 'react-native';
import {getStyles, changeStatus} from './styles';
import Images from '../../../../../assets';
import {ITrackTicker} from './types';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {useEffect, useState} from 'react';
import {listTicketData} from '../../slice/helpdesk.thunk';
import Text from '../../../../../component/text';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const TrackTicket: React.FC<ITrackTicker> = ({onPress}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const [ticketList, setTicketList] = useState<any>([]);

  useEffect(() => {
    getTicketList();
  }, []);

  const getTicketList = async () => {
    const res: any = await dispatch(listTicketData(''));
    console.log(res.payload.data);
    setTicketList(res.payload.data);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={ticketList}
        contentContainerStyle={{}}
        ListEmptyComponent={
          <View style={styles.noDataContainer}>
            <NoData />
          </View>
        }
        renderItem={({item}) => {
          return (
            <Pressable
              style={styles.card_wrapper}
              onPress={() => onPress(item)}>
              <View style={styles.status_wrapper}>
                <Text style={styles.ticket_id}>
                  Ticket ID : {item?.ticket_id}{' '}
                </Text>
                <Text
                  style={[
                    styles.status,
                    changeStatus(theme, item?.ticket_status),
                  ]}>
                  {' '}
                  {item?.ticket_status_string}
                </Text>
              </View>
              <View style={styles.detail_wrapper}>
                <View style={styles.data_wrapper}>
                  <Text style={styles.reason} numberOfLines={1}>
                    {item?.reason}
                  </Text>
                  <Text style={styles.date}>{item?.created_date_format}</Text>
                </View>
                <View style={styles.img_wrapper}>
                  <Images.Svg.RightAero />
                </View>
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
};

export default TrackTicket;
