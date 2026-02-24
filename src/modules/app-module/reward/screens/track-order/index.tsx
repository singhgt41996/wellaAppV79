import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {
  BackHandler,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {ITrackOrder} from './types';
import {getStyles} from './styles';
import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {category, rewardHistortDetail} from '../../slice/reward.thunk';
import CustomSearch from '../../../../../component/search';
import Images from '../../../../../assets';
import Text from '../../../../../component/text';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const TrackOrder: React.FC<ITrackOrder> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [selectTab, SetSelectTab] = useState('egv');
  const [selectStatusTab, setselectStatusTab] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  const [categoryData, setCategoryData] = useState<any>({});
  const [tabData, setTabData] = useState<any>([]);
  const [search, setSearch] = useState('');
  const [completeData, setCompleteData] = useState([]);
  const salonDetail = useSelector((state: any) => state.SalonPerformance.value);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      SetSelectTab('egv');
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    categoryList();
  }, [selectTab]);

  useEffect(() => {
    console.log('categoryData', categoryData);
    if (selectStatusTab == 'pending') {
      setTabData(categoryData.pending);
      setCompleteData(categoryData.pending);
    } else if (selectStatusTab == 'processed') {
      setTabData(categoryData.delivered);
      setCompleteData(categoryData.delivered);
    } else if (selectStatusTab == 'cancelled') {
      setTabData(categoryData.cancelled);
      setCompleteData(categoryData.cancelled);
    } else if (selectStatusTab == 'dispatched') {
      setTabData(categoryData.dispatched);
      setCompleteData(categoryData.dispatched);
    } else if (selectStatusTab == 'delivered') {
      setTabData(categoryData.delivered);
      setCompleteData(categoryData.delivered);
    } else if (selectStatusTab == 'redeemed') {
      setTabData(categoryData.cancelled);
      setCompleteData(categoryData.cancelled);
    }
    console.log('tabData:::', tabData);
  }, [categoryData, selectStatusTab]);

  useEffect(() => {
    const handleBackButtonPress = () => {
      goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackButtonPress,
    );
    return () => {
      backHandler.remove();
    };
  }, []);

  const categoryList = async () => {
    const type =
      selectTab == 'egv'
        ? 1
        : selectTab == 'merchandise'
        ? 2
        : selectTab == 'voucher'
        ? 4
        : 1;
    let payload = {
      user_id:
        userDetail?.user_role_id == 10 || userDetail?.user_role_id == 11
          ? userDetail?.user_id
          : salonDetail?.id,
      type: type,
    };

    const res: any = await dispatch(rewardHistortDetail(payload));
    console.log('track:::', res.payload.data.physical);
    if (selectTab == 'egv') {
      setCategoryData(res.payload.data.egv);
    } else if (selectTab == 'merchandise') {
      setCategoryData(res.payload.data.physical);
    } else {
      setCategoryData(res.payload.data.wella_prods);
    }
    setselectStatusTab('pending');
  };

  const onSearch = (value: any) => {
    setSearch(value);
    const data = completeData.filter((e: any) =>
      e?.prod_name.toLowerCase().includes(value.toLowerCase()),
    );
    setTabData(data);
  };
  const statusTabChanged = (value: any) => {
    setselectStatusTab(value);
  };

  const rewardClick = (item: any) => {
    navigation.navigate('TrackOrderDetail', {...item});
  };

  const goBack = () => {
    console.log('backfunction');
    // Check if we can go back in the current stack
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // If no screens to go back to, navigate to Main (Tabs) with Dashboard
      navigation.navigate('Main', {screen: 'Dashboard'});
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Reward" isWhite={false} onBack={goBack} />
      <View style={styles.pageView}>
        <CustomSearch
          onChangeText={e => onSearch(e)}
          placeHolder="Search"
          value={search}
        />
        <View style={styles.tabs_wrapper}>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'egv' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('egv')}>
            <Text
              style={
                selectTab == 'egv' ? styles.selectedText : styles.tabs_text
              }>
              Gift Card
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'merchandise' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('merchandise')}>
            <Text
              style={
                selectTab == 'merchandise'
                  ? styles.selectedText
                  : styles.tabs_text
              }>
              MERCHANDISE
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'voucher' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('voucher')}>
            <Text
              style={
                selectTab == 'voucher' ? styles.selectedText : styles.tabs_text
              }>
              Wella Vouchers
            </Text>
          </Pressable>
        </View>
        <View style={styles.status_tabs_wrapper}>
          <Pressable
            style={[
              styles.status_tabs,
              selectStatusTab == 'pending'
                ? styles.status_tab_selected
                : styles.status_tabs,
            ]}
            onPress={() => statusTabChanged('pending')}>
            <Text
              style={
                selectStatusTab == 'pending'
                  ? styles.status_tabs_text
                  : styles.status_tabs_text_unselected
              }>
              Pending
            </Text>
          </Pressable>
          {(selectTab == 'egv' || selectTab == 'voucher') && (
            <Pressable
              style={[
                styles.status_tabs,
                selectStatusTab == 'processed'
                  ? styles.status_tab_selected
                  : styles.status_tabs,
              ]}
              onPress={() => statusTabChanged('processed')}>
              <Text
                style={
                  selectStatusTab == 'processed'
                    ? styles.status_tabs_text
                    : styles.status_tabs_text_unselected
                }>
                Delivered
              </Text>
            </Pressable>
          )}
          {selectTab == 'merchandise' && (
            <Pressable
              style={[
                styles.status_tabs,
                selectStatusTab == 'dispatched'
                  ? styles.status_tab_selected
                  : styles.status_tabs,
              ]}
              onPress={() => statusTabChanged('dispatched')}>
              <Text
                style={
                  selectStatusTab == 'dispatched'
                    ? styles.status_tabs_text
                    : styles.status_tabs_text_unselected
                }>
                Dispatched
              </Text>
            </Pressable>
          )}
          {selectTab == 'merchandise' && (
            <Pressable
              style={[
                styles.status_tabs,
                selectStatusTab == 'delivered'
                  ? styles.status_tab_selected
                  : styles.status_tabs,
              ]}
              onPress={() => statusTabChanged('delivered')}>
              <Text
                style={
                  selectStatusTab == 'delivered'
                    ? styles.status_tabs_text
                    : styles.status_tabs_text_unselected
                }>
                Delivered
              </Text>
            </Pressable>
          )}
          {/* {
                        selectTab == 'voucher' &&
                        <Pressable style={[styles.status_tabs, selectStatusTab == 'redeemed' ? styles.status_tab_selected : styles.status_tabs]} onPress={() => statusTabChanged('redeemed')}>
                            <Text style={selectStatusTab == 'redeemed' ? styles.status_tabs_text : styles.status_tabs_text_unselected}>Redeemed</Text>
                        </Pressable>
                    } */}
          <Pressable
            style={[
              styles.status_tabs,
              selectStatusTab == 'cancelled'
                ? styles.status_tab_selected
                : styles.status_tabs,
            ]}
            onPress={() => statusTabChanged('cancelled')}>
            <Text
              style={
                selectStatusTab == 'cancelled'
                  ? styles.status_tabs_text
                  : styles.status_tabs_text_unselected
              }>
              Rejected
            </Text>
          </Pressable>
        </View>

        {tabData?.length != 0 && (
          <View style={styles.rewardTat}>
            <View style={styles.infoIcon}>
              <Images.Svg.infoBlack />
            </View>
            <Text style={styles.discription}>
              {selectTab == 'egv'
                ? `The delivery timeline for E-GVs is 3 - 5 business days from the date of RSM approval.`
                : selectTab == 'merchandise'
                ? `The delivery timeline for merchandise is 15 - 21 business days from the date of RSM approval and is subject to stock availability and logistics.`
                : `The delivery timeline for free goods vouchers is 15 - 21 business days from the date of RSM approval.`}
            </Text>
          </View>
        )}

        <FlatList
          data={tabData}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{}}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item}) => {
            return (
              <TouchableOpacity
                style={styles.rewardProduct}
                onPress={() => rewardClick(item)}>
                <View style={styles.topWrapper}>
                  <View style={styles.OrderWrapper}>
                    <Text style={styles.orderText}>Order ID</Text>
                    <Text style={styles.orderText}>#{item?.order_id}</Text>
                  </View>
                  <View style={styles.PointWrapper}>
                    <Images.Svg.PointsStarWhite />
                    <Text style={styles.pointText}>{item?.total_points}</Text>
                  </View>
                </View>
                <View style={styles.bottomWrapper}>
                  <View style={styles.imgWrapper}>
                    <Image
                      source={{uri: item?.image1}}
                      style={styles.prodImg}
                    />
                  </View>
                  <View style={styles.productWrapper}>
                    <Text style={styles.productName}>{item?.prod_name}</Text>
                    <Text style={styles.qty}>Qty : {item?.qty}</Text>
                    <View style={styles.statusWrapper}>
                      <Text style={styles.statusPending}>
                        {item?.order_status}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default TrackOrder;
