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
  Dimensions,
  StatusBar,
} from 'react-native';
import {membershipBorderColor, membershipColor, getStyles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';

import {ISalonDashboard} from './types';
import {useDispatch, useSelector} from 'react-redux';

import {SvgUri} from 'react-native-svg';
import {useFocusEffect} from '@react-navigation/native';
import Carousel from 'react-native-reanimated-carousel';
import {AppDispatch} from '../../../../../redux-store';
import {userDashboard} from '../../slice/salon-performance.thunk';
import Images from '../../../../../assets';
import UpdatedTierMemeber from '../../../membership/component/updated-tier-memeber';
import Text from '../../../../../component/text';
import {updateUserField} from '../../../../onboarding/slice/index.slice';
import FastImage from 'react-native-fast-image';
import {useAppTheme} from '../../../../../constants/theme';

const SalonDashboard: React.FC<ISalonDashboard> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [dashboard, setDashboard] = useState<any>({});
  const dispatch = useDispatch<AppDispatch>();
  const userDetail = useSelector((state: any) => state.SalonPerformance.value);
  const width = Dimensions.get('window').width;
  const {userSchemas, activeSchema, schemaConfigs} = useSelector(
    (state: any) => state.AuthSlice,
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDetails();
    });
    return unsubscribe;
  }, [navigation]);

  const menuClick = (value: any) => {
    value.module_id == 11 && navigation.navigate('SchemeList');
    value.module_id == 20 && navigation.navigate('RewardCategory');
    value.module_id == 41 && navigation.navigate('BrandZone');
    value.module_id == 39 && navigation.navigate('SalonMembership');
    value.module_id == 45 && navigation.navigate('TrackOrder');
    // Module 46: Track Your Purchase
    if (value.module_id == 46) {
      console.log('🔍 Track Purchase clicked - User Detail:', userDetail);
      console.log('👤 User Role ID:', userDetail?.user_role_id);
      console.log('🏢 Parent Enrolled:', userDetail?.parent_enrolled);

      // Check if this is a parent salon owner (role 11) with child salons
      if (userDetail?.user_role_id === 11 && userDetail?.parent_enrolled == 1) {
        // Parent salon owner: Show salon chain
        console.log('✅ Navigating to SalonChain (Parent Salon)');
        navigation.navigate('SalonChain');
      } else {
        // Child salon manager (role 12) or owner without child salons: Show monthly purchase directly
        console.log(
          '✅ Navigating to TrackSalonPurchase (Child Salon/Manager)',
        );
        navigation.navigate('TrackSalonPurchase');
      }
    }
  };

  const fetchDetails = async () => {
    console.log('routeDetail:::', userDetail);
    const data = await dispatch(userDashboard(userDetail?.id));
    console.log('dashboarddata:::::', data?.payload?.data);
    setDashboard(data?.payload?.data);
    updateTierContent(data?.payload?.data);
  };

  const updateTierContent = (newValue: any) => {
    dispatch(
      updateUserField({field: 'tier_content', value: newValue.tier_content}),
    );
    dispatch(updateUserField({field: 'tier_id', value: newValue.tier_id}));
    dispatch(
      updateUserField({
        field: 'upgrade_tier_id',
        value: newValue.upgrade_tier_id,
      }),
    );
    dispatch(
      updateUserField({
        field: 'current_achievement',
        value: newValue.current_achievement,
      }),
    );
    dispatch(
      updateUserField({
        field: 'cur_year_tier_id',
        value: newValue?.cur_year_tier_id,
      }),
    );
    dispatch(updateUserField({field: 'tier_data', value: newValue?.tier_data}));
    dispatch(
      updateUserField({field: 'display_name', value: newValue.display_name}),
    );
    // tier_id: 1,
    // upgrade_tier_id: 2,
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <StatusBar
        backgroundColor={theme.primaryBackground}
        barStyle="light-content"
      />
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={styles.header_wrapper}>
          <View style={styles.logo_wrapper}>
            <Pressable
              style={styles.bugger_menu}
              onPress={() => navigation.pop()}>
              <Images.Svg.BackIconWhite color={theme.textSecondary} />
            </Pressable>
            <Text style={styles.pageName} numberOfLines={1}>
              Salon Performance
            </Text>
          </View>

          <View style={styles.notification_wrapper}>
            <Pressable
              style={styles.points_wrapper}
              onPress={() => navigation.navigate('PointLedger')}>
              <Images.Svg.Coin />
              <Text style={styles.points_text}>{dashboard?.total_points}</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.user_name_wrapper}>
          {/* <Pressable style={[styles.userTierWrapper, membershipBorderColor(dashboard?.tier_id)]} onPress={() => navigation.navigate('SalonMembership')}>
                        <View style={styles.tierImgWrapper}>
                            <Image source={dashboard?.tier_id == 1 ? Images.Png.BronzeStar : dashboard?.tier_id == 2 ? Images.Png.SilverStar : dashboard?.tier_id == 3 ? Images.Png.GoldStar : dashboard?.tier_id == 4 ? Images.Png.PlatinumStar : Images.Png.BronzeStar} style={styles.tierImg} />
                        </View>
                        <View style={styles.tierContent}>
                            <Text style={[styles.currentTier, membershipColor(dashboard?.tier_id)]}>{dashboard?.tier_id == 1 ? 'BRONZE' : dashboard?.tier_id == 2 ? 'SILVER' : dashboard?.tier_id == 3 ? 'GOLD' : dashboard?.tier_id == 4 ? 'PLATINUM' : 'BRONZE'}</Text>
                            <Text style={styles.membershipText}>Membership</Text>
                        </View>
                    </Pressable> */}

          {activeSchema === 'public' && (
            <TouchableOpacity
              onPress={() => navigation.navigate('SalonMembership')}
              style={{marginBottom: 10}}>
              {userDetail?.tier_id == 1 ? (
                <Images.Svg.BrozeTier />
              ) : userDetail?.tier_id == 2 ? (
                <Images.Svg.SilverTier />
              ) : userDetail?.tier_id == 3 ? (
                <Images.Svg.GoldTier />
              ) : userDetail?.tier_id == 4 ? (
                <Images.Svg.PlatinumTier />
              ) : (
                ''
              )}
            </TouchableOpacity>
          )}
          <Text style={styles.name_text} numberOfLines={1}>
            {dashboard?.display_name}
            {/* {dashboard?.outlet_name} */}
          </Text>

          <Text style={styles.outlet_name}>
            {dashboard?.outlet_name}
            {/* {userDetail?.outlet_code} */}
          </Text>
        </View>
        <View></View>

        {activeSchema === 'public' && (
          <TouchableOpacity
            style={styles.tierWrapper}
            onPress={() => navigation.navigate('SalonMembership')}>
            <UpdatedTierMemeber />
          </TouchableOpacity>
        )}

        <View style={styles.slider_wrapper}>
          <Carousel
            loop
            width={width}
            height={width / 2}
            autoPlay={true}
            data={dashboard?.banner_array || []}
            scrollAnimationDuration={3000}
            // onSnapToItem={(index) => console.log('current index:', index)}
            renderItem={({item}: any) => (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  paddingHorizontal: 15,
                }}>
                {/* <Image source={{ uri: dashboard?.banner }} style={styles.bannerImg} /> */}
                <FastImage
                  style={styles.bannerImg}
                  source={{
                    uri: item?.image, // Replace with your image URL
                    priority: FastImage.priority.normal, // Optional: Set the image loading priority
                  }}
                  resizeMode={FastImage.resizeMode.stretch} // Optional: Set how the image should be resized
                />
              </View>
            )}
          />
        </View>
        <View style={styles.bottom_wrapper}>
          <View style={styles.menu_wrapper}>
            {dashboard?.modules?.map((item: any, index: any) => {
              return (
                <Pressable
                  style={styles.menu}
                  onPress={() => menuClick(item)}
                  key={index}>
                  <View style={styles.menu_img}>
                    <View style={styles.img_wrapper}>
                      <SvgUri width={25} height={25} uri={item?.module_icon} />
                    </View>
                  </View>
                  <View style={styles.textWrapper}>
                    <Text style={styles.menu_text}>{item?.module_name}</Text>
                    <Text style={styles.menuInfo}>{item?.module_desc}</Text>
                  </View>
                  <View style={styles.leftAeroWrapper}>
                    <View style={styles.aeroImg}>
                      <Images.Svg.dashboardRight />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SalonDashboard;
