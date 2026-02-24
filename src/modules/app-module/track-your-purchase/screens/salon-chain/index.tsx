import {View, Text, FlatList, Pressable, TouchableOpacity} from 'react-native';
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {ISalonChain} from './types';
import {useDispatch, useSelector} from 'react-redux';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import CustomHeader from '../../../../../component/header/index';
import {AppDispatch} from '../../../../../redux-store';
import {getSalonChainList} from '../../slice/track_purchase.thunk';
import Images from '../../../../../assets';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const SalonChain: React.FC<ISalonChain> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const userDetails = useSelector((state: any) => state.AuthSlice.user);
  const selectedSalon = useSelector(
    (state: any) => state.SalonPerformance.value,
  );

  const dispatch = useDispatch<AppDispatch>();
  const {salonList} = useSelector((state: any) => state.TrackYourPurchase);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDetails();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchDetails = () => {
    // Determine user_id based on role:
    // - If logged-in user is Owner (role 11), use their own user_id
    // - If logged-in user is SR (role 10) viewing a salon, use selectedSalon's id
    let userId;

    if (userDetails?.user_role_id === 11 || userDetails?.user_role_id === 12) {
      // Owner or Manager: use their own user_id
      userId = userDetails?.user_id;
    } else if (userDetails?.user_role_id === 10) {
      // SR: use selected salon's id, fallback to SR's id
      userId = selectedSalon?.id || userDetails?.user_id;
    } else {
      // Fallback
      userId = userDetails?.user_id;
    }

    console.log('🔍 Fetching salon chain for user_id:', userId);
    console.log(
      '👤 Logged-in User Role:',
      userDetails?.user_role_id,
      'User ID:',
      userDetails?.user_id,
    );
    console.log('🏪 Selected Salon:', selectedSalon);
    dispatch(getSalonChainList(userId));
  };

  useEffect(() => {
    console.log('🟢 Salon List UPDATED from Redux:', salonList);
  }, [salonList]);

  const handlePress = (item: any) => {
    console.log('Pressed item:', item);
    navigation.navigate('TrackSalonPurchase', {salonData: item});
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Salon Chain" isWhite={false} />
      <View style={styles.contentWrapper}>
        <View style={styles.point_detail_wrapper}>
          <View style={styles.point_detail}>
            <View style={styles.coin_wrapper}>
              <Text style={styles.point_number}>
                {Math.floor(
                  salonList?.total_salon_purchases?.[0]?.total_sales || 0,
                )}
              </Text>
            </View>
            <Text style={styles.point_text}>Total Sales</Text>
          </View>
          <View style={styles.point_detail_data}>
            <View style={styles.coin_wrapper}>
              <Text style={styles.point_number}>
                {Math.floor(
                  salonList?.total_salon_purchases?.[0]?.total_returns || 0,
                )}
              </Text>
            </View>
            <Text style={styles.point_text}>Total Returns</Text>
          </View>
          <View style={styles.point_detail}>
            <View style={styles.coin_wrapper}>
              <Text style={styles.point_number}>
                {Math.floor(
                  salonList?.total_salon_purchases?.[0]?.net_sales || 0,
                )}
              </Text>
            </View>
            <Text style={styles.point_text}>Net Sales</Text>
          </View>
        </View>
        <FlatList
          data={salonList?.salon_purchases || []}
          keyExtractor={item => `${item.outlet_code} + ${item.outlet_name}`}
          contentContainerStyle={{}}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item}) => (
            <TouchableOpacity onPress={() => handlePress(item)}>
              <View
                style={[
                  styles.card_wrapper,
                  {flexDirection: 'row', justifyContent: 'space-between'},
                ]}>
                <View>
                  <Text style={styles.salon_name}>{item.outlet_name}</Text>
                  <Text style={styles.location}>{item.outlet_code}</Text>
                  <Text style={styles.location}>
                    {item.cityname}, {item.state_name}
                  </Text>
                </View>
                <View style={styles.pills}>
                  <Text style={styles.pills_text}>
                    {Math.floor(item.net_sales || 0)}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default SalonChain;
