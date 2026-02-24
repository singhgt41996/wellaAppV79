import {FlatList, ScrollView, View} from 'react-native';
import {getStyles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../component/header';
import Images from '../../../../assets';
import DateTimePicker from '@react-native-community/datetimepicker';
import {useEffect, useState} from 'react';
import UpdatedTierMemeber from '../../membership/component/updated-tier-memeber';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../redux-store';
import {ledgerDeatail} from '../slice/ledger.thunk';
import LedgerDate from '../component/ledger-date';
import CustomLedgerSelectBox from '../component/ledger-select';
import {IPointLedger} from './types';
import Text from '../../../../component/text';
import moment from 'moment';
import NoData from '../../../../component/no-data';
import {useAppTheme} from '../../../../constants/theme';

const PointLedger: React.FC<IPointLedger> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [date, setDate] = useState(new Date());
  const dispatch = useDispatch<AppDispatch>();
  const [pointData, setPointData] = useState<any>({});
  const [filter, setFilter] = useState<any>({});
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  const salonPerformace = useSelector(
    (state: any) => state.SalonPerformance.value,
  );
  const filterData = [
    {
      id: 1,
      value: 'All Points',
    },
    {
      id: 2,
      value: 'Earned',
    },
    {
      id: 3,
      value: 'Redeemed',
    },
  ];

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // setDate(new Date())
      setFilter({
        id: 1,
        value: 'All Points',
      });
      // getLedgerData()
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    console.log('filter:::', salonPerformace);
    getLedgerData();
  }, [filter, date]);

  const onChangeFilter = (value: any, type: any) => {
    if (type == 'select') setFilter(value);
    if (type == 'date') setDate(value);
  };

  const getLedgerData = async () => {
    const param: any = {
      date: moment(date).format('MM/YYYY'),
      search: filter.id,
      user_id:
        userDetail?.user_role_id == 10
          ? salonPerformace?.id
          : userDetail?.user_id,
    };
    const res: any = await dispatch(ledgerDeatail(param));
    console.log(res.payload.data.points_summary);
    await setPointData(res.payload.data);
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Ledger" isWhite={true} />
      <ScrollView style={styles.page_view} showsVerticalScrollIndicator={false}>
        {/* <UpdatedTierMemeber /> */}
        <View style={styles.point_detail_wrapper}>
          <View style={styles.point_detail}>
            <View style={styles.coin_wrapper}>
              <Images.Svg.Coin />
              <Text style={styles.point_number}>
                {' '}
                {pointData?.points_summary?.earned?.points}
              </Text>
            </View>
            <Text style={styles.point_text}>Earned</Text>
          </View>
          <View style={styles.point_detail_data}>
            <View style={styles.coin_wrapper}>
              <Images.Svg.Coin />
              <Text style={styles.point_number}>
                {' '}
                {pointData?.points_summary?.redeemed?.points}
              </Text>
            </View>
            <Text style={styles.point_text}>Redeemed</Text>
          </View>
          <View style={styles.point_detail}>
            <View style={styles.coin_wrapper}>
              <Images.Svg.Coin />
              <Text style={styles.point_number}>
                {' '}
                {pointData?.points_summary?.balance?.points}
              </Text>
            </View>
            <Text style={styles.point_text}>Balance</Text>
          </View>
        </View>

        <View style={styles.filter_werapper}>
          <View style={styles.date_wrapper}>
            <LedgerDate
              placeholder="Select date"
              selectedDate={date}
              onSelectDate={e => onChangeFilter(e, 'date')}
            />
          </View>
          <View style={styles.select_wrapper}>
            <CustomLedgerSelectBox
              options={filterData}
              selectedValue={filter}
              onSelect={e => onChangeFilter(e, 'select')}
              labelKey="value"
              valueKey="id"
            />
          </View>
        </View>
        <FlatList
          data={pointData?.points_summary?.summary}
          contentContainerStyle={{marginBottom: 40}}
          renderItem={({item, index}) => {
            return (
              <View style={styles.trasection_tile} key={index}>
                <View style={styles.trasection_detail}>
                  <View style={{flexDirection: 'row'}}>
                    <Text style={styles.trasenctionId}>
                      Transaction ID : {item?.id}
                    </Text>
                    <Text style={styles.entry_date}>{item?.datetime}</Text>
                  </View>
                  <Text style={styles.entry_name}>
                    Description : {item?.title}
                    {/* {
                                        item?.points_type == 1 ?
                                            `Description : ${item?.title}` :
                                            item?.points_type == 8 ?
                                                `Description : ${item?.title}` :
                                                item?.points_type == 2 ?
                                                    `Description : ${item?.title}` : ``
                                    } */}
                  </Text>
                  <View style={{flexDirection: 'row'}}>
                    <Text style={styles.invoiceNumber}>
                      {item?.points_type == 1
                        ? `Invoice Number : ${item?.invoice_number}`
                        : item?.points_type == 8
                        ? `Reward Order ID : ${item?.order_id}`
                        : item?.points_type == 2
                        ? `Scheme : ${item?.scheme_name}`
                        : ``}
                    </Text>
                    {item?.sign == '-' ? (
                      <Text style={styles.debit_points}>
                        - {item?.points} Points
                      </Text>
                    ) : (
                      <Text style={styles.credit_points}>
                        + {item?.points} Points
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            );
          }}
        />
        {pointData?.points_summary?.summary?.length == 0 && (
          <View style={styles.noDataContainer}>
            <NoData />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PointLedger;
