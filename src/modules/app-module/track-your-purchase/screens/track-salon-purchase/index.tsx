import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import React, {useEffect, useLayoutEffect} from 'react';
import {ITrackSalonPurchase} from './types';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header/index';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {getSalonMonthlyPurchaseData} from '../../slice/track_purchase.thunk';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const TrackSalonPurchase: React.FC<ITrackSalonPurchase> = ({
  navigation,
  route,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const {monthlyPurchaseList} = useSelector(
    (state: any) => state.TrackYourPurchase,
  );

  const userDetails = useSelector((state: any) => state.AuthSlice.user);
  const selectedSalon = useSelector(
    (state: any) => state.SalonPerformance.value,
  );
  const dispatch = useDispatch<AppDispatch>();
  const salonData = route.params?.salonData;
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDetails();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchDetails = async () => {
    // Priority order for determining which user_id to use:
    // 1. salonData from navigation (when coming from SalonChain page)
    // 2. For Owner/Manager (role 11/12): use their own user_id
    // 3. For SR (role 10): use selectedSalon from Redux
    // 4. Fallback: logged-in user's user_id

    let userId;

    if (salonData?.user_id) {
      // Coming from SalonChain - use the selected salon's user_id
      userId = salonData.user_id;
    } else if (
      userDetails?.user_role_id === 11 ||
      userDetails?.user_role_id === 12
    ) {
      // Owner or Manager logged in directly - use their own user_id
      userId = userDetails?.user_id;
    } else if (userDetails?.user_role_id === 10 && selectedSalon?.id) {
      // SR viewing a selected salon's dashboard - use selectedSalon's id
      userId = selectedSalon.id;
    } else {
      // Fallback to logged-in user's id
      userId = userDetails?.user_id;
    }

    console.log('🔍 Fetching purchase data for user_id:', userId);
    console.log('📦 Navigation salonData:', salonData);
    console.log(
      '👤 Logged-in User Role:',
      userDetails?.user_role_id,
      'User ID:',
      userDetails?.user_id,
    );
    console.log('🏪 Selected Salon from Redux:', selectedSalon);

    dispatch(getSalonMonthlyPurchaseData(userId));
  };

  useEffect(() => {
    console.log(
      '🟢 Monthly Purchase List UPDATED from Redux:',
      monthlyPurchaseList,
    );
  }, [monthlyPurchaseList]);

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title={'Track Your Purchase'} isWhite={false} />
      <View style={styles.contentWrapper}>
        <View style={styles.point_detail_wrapper}>
          <View style={styles.point_detail}>
            <View style={styles.coin_wrapper}>
              <Text style={styles.point_number}>
                {Math.floor(monthlyPurchaseList?.total?.[0]?.total_sales || 0)}
              </Text>
            </View>
            <Text style={styles.point_text}>Total Sales</Text>
          </View>
          <View style={styles.point_detail_data}>
            <View style={styles.coin_wrapper}>
              <Text style={styles.point_number}>
                {Math.floor(
                  monthlyPurchaseList?.total?.[0]?.total_returns || 0,
                )}
              </Text>
            </View>
            <Text style={styles.point_text}>Total Returns</Text>
          </View>
          <View style={styles.point_detail}>
            <View style={styles.coin_wrapper}>
              <Text style={styles.point_number}>
                {Math.floor(monthlyPurchaseList?.total?.[0]?.net_sales || 0)}
              </Text>
            </View>
            <Text style={styles.point_text}>Net Sales</Text>
          </View>
        </View>

        <FlatList
          data={monthlyPurchaseList?.monthly_data || []}
          keyExtractor={item => item.month.toString()}
          contentContainerStyle={{}}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item}) => (
            <View
              style={[
                styles.card_wrapper,
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                },
              ]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingLeft: 5,
                }}>
                <View style={[styles.iconWrapper]}>
                  <Images.Svg.CalenderIcon />
                </View>
                <Text style={[styles.month_name, {marginLeft: 15}]}>
                  {item.month}
                </Text>
              </View>
              <Text style={[styles.amount, {paddingRight: 10}]}>
                {Math.floor(item.net_sales || 0)}
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default TrackSalonPurchase;
