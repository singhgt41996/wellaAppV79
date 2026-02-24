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
import Images from '../../../../assets';
import {IDashboard} from './types';
import {useDispatch, useSelector} from 'react-redux';
import {userDashboard} from '../slice/dashboard.thunk';
import {AppDispatch} from '../../../../redux-store';
import {SvgUri} from 'react-native-svg';
import {useFocusEffect} from '@react-navigation/native';
import Carousel from 'react-native-reanimated-carousel';
import UpdatedTierMemeber from '../../membership/component/updated-tier-memeber';
import FastImage from 'react-native-fast-image';
import Text from '../../../../component/text';
import {updateUserField} from '../../../onboarding/slice/index.slice';
import {schemeDetail} from '../../scheme/slice/scheme.thunk';
import {useAppTheme} from '../../../../constants/theme';

// function Dashboard(props: IDashboard): React.JSX.Element {
const Dashboard: React.FC<IDashboard> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [dashboard, setDashboard] = useState<any>({});
  const dispatch = useDispatch<AppDispatch>();
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  const {userSchemas, activeSchema, schemaConfigs} = useSelector(
    (state: any) => state.AuthSlice,
  );
  console.log('userDetail:::', userDetail);
  console.log('userSchemas:::', userSchemas);
  console.log('activeSchema:::', activeSchema);
  console.log('schemaConfigs:::', schemaConfigs);

  // Get active schema config for app_logo
  const activeSchemaConfig =
    schemaConfigs && Array.isArray(schemaConfigs)
      ? schemaConfigs.find((config: any) => config.schema_name === activeSchema)
      : null;

  console.log('activeSchemaConfig:::', activeSchemaConfig);
  console.log('app_logo:::', activeSchemaConfig?.app_logo);

  const width = Dimensions.get('window').width;
  const menuClick = (value: any) => {
    value.module_id == 36 && navigation.navigate('OutletList');
    value.module_id == 11 && navigation.navigate('SchemeList');
    value.module_id == 20 && navigation.navigate('RewardCategory');
    value.module_id == 41 && navigation.navigate('BrandZone');
    value.module_id == 39 &&
      userDetail.user_role_id == 11 &&
      navigation.navigate('SalonMembership');
    value.module_id == 39 &&
      userDetail.user_role_id == 10 &&
      navigation.navigate('SeMembership');
    value.module_id == 40 && navigation.navigate('SalonList');
    value.module_id == 46 &&
      userDetail.user_role_id == 11 &&
      navigation.navigate('SalonChain');
    value.module_id == 46 &&
      userDetail.user_role_id == 12 &&
      navigation.navigate('TrackSalonPurchase');
    // value == 'ledger' && props.navigation.navigate('PointLedger')
  };

  const userPefile = () => {
    navigation.navigate('UserProfile');
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDetails();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchDetails = async () => {
    const data = await dispatch(userDashboard());
    console.log('Response in Dashboard Page', data);
    setDashboard(data?.payload?.data);
    console.log('dashboard:::::', data?.payload?.data);
    if (data.payload.data) {
      updateTierContent(data.payload.data);
    }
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
        value: newValue.cur_year_tier_id,
      }),
    );
    dispatch(updateUserField({field: 'tier_data', value: newValue.tier_data}));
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
            <Pressable style={styles.bugger_menu} onPress={userPefile}>
              <Images.Svg.WhiteBurger />
            </Pressable>
            {/* {
                            userDetail?.user_role_id == 11 &&
                            <Pressable style={[styles.userTierWrapper, membershipBorderColor(theme, userDetail?.tier_id)]} onPress={() => navigation.navigate('SalonMembership')}>
                                <View style={styles.tierImgWrapper}>
                                    <Image source={userDetail?.tier_id == 1 ? Images.Png.BronzeStar : userDetail?.tier_id == 2 ? Images.Png.SilverStar : userDetail?.tier_id == 3 ? Images.Png.GoldStar : userDetail?.tier_id == 4 ? Images.Png.PlatinumStar : Images.Png.BronzeStar} style={styles.tierImg} />
                                </View>
                                <View style={styles.tierContent}>
                                    <Text style={[styles.currentTier, membershipColor(theme, userDetail?.tier_id)]}>{userDetail?.tier_id == 1 ? 'BRONZE' : userDetail?.tier_id == 2 ? 'SILVER' : userDetail?.tier_id == 3 ? 'GOLD' : userDetail?.tier_id == 4 ? 'PLATINUM' : 'BRONZE'}</Text>
                                    <Text style={styles.membershipText}>Membership</Text>
                                </View>
                            </Pressable>
                        } */}
            {userDetail?.user_role_id == 11 && activeSchema == 'public' && (
              <TouchableOpacity
                onPress={() => navigation.navigate('SalonMembership')}>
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
          </View>
          <View style={styles.logo}>
            {activeSchema === 'public' || !activeSchemaConfig?.app_logo ? (
              <Images.Svg.WellaDashboardLogo />
            ) : (
              <FastImage
                style={{width: 140, height: 140}}
                source={{
                  uri: activeSchemaConfig.app_logo,
                  priority: FastImage.priority.high,
                }}
                resizeMode={FastImage.resizeMode.contain}
              />
            )}
          </View>
          <View style={styles.notification_wrapper}>
            {userDetail &&
              (userDetail.user_role_id == 11 ||
                userDetail.user_role_id == 12) && (
                <Pressable
                  style={styles.points_wrapper}
                  onPress={() => navigation.navigate('PointLedger')}>
                  <Images.Svg.Coin />
                  <Text style={styles.points_text}>
                    {dashboard?.total_points}
                  </Text>
                </Pressable>
              )}

            <Pressable
              style={styles.notifications}
              onPress={() => navigation.navigate('Notification')}>
              <Images.Svg.Notification />
            </Pressable>
          </View>
        </View>
        <View style={styles.user_name_wrapper}>
          <Text style={styles.name_text} numberOfLines={1}>
            Hello {dashboard?.display_name}!
          </Text>
          {userDetail &&
          userDetail.user_role_id == 10 &&
          dashboard?.city &&
          dashboard?.state ? (
            <Text style={styles.outlet_name}>
              {dashboard?.city}, {dashboard?.state}
            </Text>
          ) : (
            <Text style={styles.outlet_name}>{dashboard?.outlet_name}</Text>
          )}
        </View>
        {userDetail &&
          userDetail.user_role_id == 11 &&
          activeSchema == 'public' && (
            <TouchableOpacity
              style={styles.tierWrapper}
              onPress={() => navigation.navigate('SalonMembership')}>
              <UpdatedTierMemeber></UpdatedTierMemeber>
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

export default Dashboard;
