import React, {useCallback, useEffect, useState} from 'react';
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
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import Images from '../../../../../assets';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import CustomSearch from '../../../../../component/search';
import {ISalonList} from './types';
import {enrollSalonDetail} from '../../slice/salon-performance.thunk';
import {getStyles} from './styles';
import Text from '../../../../../component/text';
import {setSalonPerformance} from '../../slice';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const SalonList: React.FC<ISalonList> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [selectTab, SetSelectTab] = useState('not_iniated');
  const [salonDetail, setSalonDetail] = useState<any>([]);
  const [searchValue, setSearchValue] = useState('');

  const [completeData, setcompleteData] = useState<any>([]);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      salonDataList();
    });
    return unsubscribe;
  }, []);

  const salonDataList = async () => {
    const res: any = await dispatch(enrollSalonDetail());
    console.log('salonDATA :::', res.payload.data.data.EnrolmentData);
    const salon: any = res.payload.data.data.EnrolmentData.filter(
      (e: any) => e.enr_status !== 0,
    );
    setcompleteData(salon);
    setSalonDetail(salon);
  };

  const salonClicked = async (salon: any) => {
    if (salon.enr_status !== 0) {
      console.log('salon::::', salon);
      await dispatch(setSalonPerformance(salon));
      navigation.navigate('SalonDashboard');
    }
  };

  const searchValueChange = (value: string) => {
    setSearchValue(value);
    console.log(value);
    const data = completeData.filter(
      (e: any) =>
        (e.outlet_name !== null &&
          e.outlet_name.toLowerCase().includes(value.toLowerCase())) ||
        (e.outlet_code !== null && e.outlet_code.includes(value)),
    );
    setSalonDetail(data);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="Select Salon" isWhite={false} />
      <View style={styles.page_bgcolor}>
        <View style={styles.data_wrapper}>
          <CustomSearch
            placeHolder={'Search by Salon Name or Code'}
            value={searchValue}
            onChangeText={searchValueChange}
          />
          <FlatList
            data={salonDetail}
            contentContainerStyle={{paddingBottom: 250}}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.noDataContainer}>
                <NoData />
              </View>
            }
            renderItem={({item}) => {
              return (
                <Pressable
                  style={styles.salon_card}
                  onPress={() => salonClicked(item)}>
                  <View style={styles.salon_name_deatil}>
                    <Text style={styles.salon_name}>{item?.outlet_name}</Text>
                    <View style={{flexDirection: 'row', marginTop: 5}}>
                      <View style={{flex: 1, justifyContent: 'flex-end'}}>
                        <Text style={styles.salon_city} numberOfLines={1}>
                          {item?.cityname}
                        </Text>
                        <Text style={styles.salon_city} numberOfLines={1}>
                          Salon Code: {item?.outlet_code}
                        </Text>
                      </View>
                      <View
                        style={{
                          flex: 1,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        {item?.tier_name == 'Bronze' ? (
                          <Images.Svg.BrozeTier />
                        ) : item?.tier_name == 'Silver' ? (
                          <Images.Svg.SilverTier />
                        ) : item?.tier_name == 'Gold' ? (
                          <Images.Svg.GoldTier />
                        ) : item?.tier_name == 'Platinum' ? (
                          <Images.Svg.PlatinumTier />
                        ) : (
                          ''
                        )}
                      </View>
                    </View>
                  </View>
                  {selectTab == 'not_iniated' && (
                    <View style={styles.right_aero}>
                      <Images.Svg.RightAero />
                    </View>
                  )}
                </Pressable>
              );
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SalonList;
