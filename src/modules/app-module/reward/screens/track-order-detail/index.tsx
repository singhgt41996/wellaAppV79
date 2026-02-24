import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {FlatList, ScrollView, TouchableOpacity, View} from 'react-native';
import {ITrackOrderDetail} from './types';
import {getStyles} from './styles';
import Clipboard from '@react-native-clipboard/clipboard';
import Images from '../../../../../assets';
import showAlert from '../../../../../component/alert';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {useEffect, useState} from 'react';
import {rewardVoucherDetail} from '../../slice/reward.thunk';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const TrackOrderDetail: React.FC<ITrackOrderDetail> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const routerDetail: any = route.params;
  const [voucherDetail, setVoucherDetail] = useState<any>([]);
  const userDetail = useSelector((state: any) => state.AuthSlice.user);

  useEffect(() => {
    navigation.addListener('focus', () => {
      getVoucherDetail();
    });
  }, []);

  const getVoucherDetail = async () => {
    let payload = {
      order_id: routerDetail?.order_id,
    };
    const res = await dispatch(rewardVoucherDetail(payload));
    console.log('voucher:::', res.payload.data);
    setVoucherDetail(res.payload.data);
  };
  const copyToClipboard = (vlaue: any) => {
    Clipboard.setString(vlaue);
    showAlert({
      title: 'success',
      message: JSON.parse(JSON.stringify(`Copied to Clipboard ${vlaue}`)),
      cancelBtnText: 'Ok',
    });
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Reward" isWhite={false} />
      <View style={styles.pageWrapper}>
        {/* Static Header Content */}
        <View style={styles.pageView}>
          <View style={styles.topWrapper}>
            <Text style={styles.productName}>{routerDetail?.prod_name}</Text>
            <View style={styles.row}>
              <Text style={styles.th}>Quantity </Text>
              <Text style={styles.td}>{routerDetail?.qty}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.th}>Order ID </Text>
              <Text style={styles.td}>{routerDetail?.order_id}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.th}>Order Reference ID </Text>
              <Text style={styles.td}>{routerDetail?.order_ref}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.th}>Total Points </Text>
              <Text style={styles.td}>{routerDetail?.total_points}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.th}>Ordered </Text>
              <Text style={styles.td}>{routerDetail?.createdat}</Text>
            </View>
            {routerDetail?.updatedat && (
              <View style={styles.row}>
                <Text style={styles.th}>{routerDetail?.order_status} </Text>
                <Text style={styles.td}>{routerDetail?.updatedat}</Text>
              </View>
            )}
            {routerDetail?.order_status === 'Order Cancelled' && (
              <Text style={styles.reason}>
                Reason : {routerDetail?.reason_text}
              </Text>
            )}
          </View>
        </View>

        {/* Scrollable FlatList only */}
        {voucherDetail.length > 0 && userDetail.user_role_id === 11 && (
          <View style={{flex: 1, backgroundColor: theme.white}}>
            <Text style={[styles.heading, {paddingHorizontal: 16}]}>
              Denomination Details
            </Text>
            <FlatList
              data={voucherDetail}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={true}
              contentContainerStyle={{
                paddingHorizontal: 16,
                paddingBottom: 40,
              }}
              renderItem={({item}) => (
                <View style={styles.voucherWrapper}>
                  <View style={styles.voucherRow}>
                    <Text style={styles.voucherHeading}>Denomination</Text>
                    <View style={styles.voucherDetail}>
                      <Text style={styles.code}>{item?.denominations}</Text>
                    </View>
                  </View>
                  <View style={styles.voucherRow}>
                    <Text style={styles.voucherHeading}>Offer Code</Text>
                    <TouchableOpacity
                      style={styles.voucherDetail}
                      onPress={() => copyToClipboard(item?.offer_code)}>
                      <Text style={styles.code}>{item?.offer_code}</Text>
                      <Images.Svg.File />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.voucherRow}>
                    <Text style={styles.voucherHeading}>Offer Code Pin</Text>
                    <TouchableOpacity
                      style={styles.voucherDetail}
                      onPress={() => copyToClipboard(item?.offercode_pin)}>
                      <Text style={styles.code}>{item?.offercode_pin}</Text>
                      <Images.Svg.File />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.voucherRow}>
                    <Text style={styles.voucherHeading}>Expiry Date</Text>
                    <View style={styles.voucherDetail}>
                      <Text style={styles.code}>
                        {item?.offercode_validity}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default TrackOrderDetail;
