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
  Alert,
} from 'react-native';
import {getStyles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';

import {IOutletList} from './types';
import CustomHeader from '../../../../../component/header';
import Images from '../../../../../assets';
import {useDispatch} from 'react-redux';
import {salonList} from '../../slice/enrollment.thunk';
import {AppDispatch} from '../../../../../redux-store';
import CustomSearch from '../../../../../component/search';
import {useFocusEffect} from '@react-navigation/native';
import Text from '../../../../../component/text';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

function OutletList(props: IOutletList): React.JSX.Element {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [selectTab, SetSelectTab] = useState('not_iniated');
  const [salonDetail, setSalonDetail] = useState({
    pending: [],
    enrolled: [],
  });
  const [searchValue, setSearchValue] = useState('');

  const [tabsData, setTabsData] = useState<any>([]);
  const dispatch = useDispatch<AppDispatch>();
  // useEffect(() => {
  //     salonDataList()
  // }, [])
  useFocusEffect(
    useCallback(() => {
      salonDataList();
    }, []),
  );

  useEffect(() => {
    if (selectTab === 'not_iniated') {
      setTabsData(salonDetail.pending);
    } else {
      setTabsData(salonDetail.enrolled);
    }
  }, [selectTab, salonDetail]);

  const salonDataList = async () => {
    const data = await dispatch(salonList());
    setSalonDetail({
      pending: data.payload.data.EnrolmentData.filter(
        (e: any) => e.enr_status === 0,
      ),
      enrolled: data.payload.data.EnrolmentData.filter(
        (e: any) => e.enr_status !== 0,
      ),
    });
    console.log('pending::', salonDetail.pending);
  };

  const salonClicked = (salon: any) => {
    // Check if it's a child role and parent is not enrolled
    if (salon.user_role_id === 12 && salon.parent_enrolled === 0) {
      Alert.alert('Cannot Proceed', 'First enroll parent salon.');
      return;
    }

    if (salon.enr_status == 0) {
      props.navigation.navigate('EnrollSalon', {...salon});
    } else {
      props.navigation.navigate('ViewEnrolledSalon', {...salon});
    }
  };

  const tabChanged = (value: string) => {
    SetSelectTab(value);
  };

  const searchValueChange = (value: string) => {
    setSearchValue(value);
    console.log(value);
    if (selectTab === 'not_iniated') {
      const data = salonDetail.pending.filter(
        (e: any) =>
          (e.outlet_name !== null &&
            e.outlet_name.toLowerCase().includes(value.toLowerCase())) ||
          (e.outlet_code !== null && e.outlet_code.includes(value)),
      );
      setTabsData(data);
    } else {
      const data = salonDetail.enrolled.filter(
        (e: any) =>
          (e.outlet_name !== null &&
            e.outlet_name.toLowerCase().includes(value.toLowerCase())) ||
          (e.outlet_code !== null && e.outlet_code.includes(value)),
      );
      setTabsData(data);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="Enrolment" isWhite={false} />
      <View style={styles.page_bgcolor}>
        <View style={styles.top_view}></View>
        <View style={styles.bottom_view}>
          <View style={styles.salon_detail_wrapper}>
            <View style={styles.salon_detail}>
              <Text style={styles.salon_number}>
                {salonDetail.pending.length + salonDetail.enrolled.length}
              </Text>
              <Text style={styles.salon_text}>Total Salons</Text>
            </View>
            <View style={styles.salon_detail_with_border}>
              <Text style={styles.salon_number}>
                {salonDetail.pending.length}
              </Text>
              <Text style={styles.salon_text}>Not Initiated</Text>
            </View>
            <View style={styles.salon_detail}>
              <Text style={styles.salon_number}>
                {salonDetail.enrolled.length}
              </Text>
              <Text style={styles.salon_text}>Enrolled</Text>
            </View>
          </View>
          <View style={styles.tabs_wrapper}>
            <Pressable
              style={[
                styles.tabs,
                selectTab == 'not_iniated' ? styles.tab_selected : styles.tabs,
              ]}
              onPress={() => tabChanged('not_iniated')}>
              <Text
                style={
                  selectTab == 'not_iniated'
                    ? styles.tabs_text
                    : styles.tabs_text_unselected
                }>
                Not Initiated
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.tabs,
                selectTab == 'enrolled' ? styles.tab_selected : styles.tabs,
              ]}
              onPress={() => tabChanged('enrolled')}>
              <Text
                style={
                  selectTab == 'enrolled'
                    ? styles.tabs_text
                    : styles.tabs_text_unselected
                }>
                Enrolled
              </Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.data_wrapper}>
          <CustomSearch
            placeHolder={'Search by Salon Name or Code'}
            value={searchValue}
            onChangeText={searchValueChange}
          />
          <FlatList
            data={tabsData}
            contentContainerStyle={{paddingBottom: 250}}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.noDataContainer}>
                <NoData />
              </View>
            }
            renderItem={({item}) => {
              const isDisabled =
                item.user_role_id === 12 && item.parent_enrolled === 0;
              return (
                <View>
                  <Pressable
                    style={[styles.salon_card, isDisabled && {opacity: 0.5}]}
                    onPress={() => salonClicked(item)}>
                    <View style={styles.salon_name_deatil}>
                      <Text style={styles.salon_name}>
                        {item?.outlet_name}{' '}
                      </Text>
                      <View style={{flexDirection: 'row', marginTop: 5}}>
                        <View style={{flex: 1, justifyContent: 'flex-end'}}>
                          {isDisabled ? (
                            <Text
                              style={{
                                color: '#FF6B6B',
                                fontSize: 12,
                                fontWeight: '500',
                              }}>
                              Enrol Parent role first to proceed
                            </Text>
                          ) : (
                            <>
                              <Text style={styles.salon_city} numberOfLines={1}>
                                {item?.cityname}
                              </Text>
                              <Text style={styles.salon_city} numberOfLines={1}>
                                Salon Code: {item?.outlet_code}
                              </Text>
                            </>
                          )}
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

                    {selectTab == 'not_iniated' && !isDisabled && (
                      <View style={styles.right_aero}>
                        <Images.Svg.RightAero />
                      </View>
                    )}
                  </Pressable>
                </View>
              );
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default OutletList;
