import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {ISelectAddress} from './types';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import TableComponent from '../../../../../component/table';
import CustomButton from '../../../../../component/button';
import {useDispatch, useSelector} from 'react-redux';
import {useEffect, useState} from 'react';
import {AppDispatch} from '../../../../../redux-store';
import {
  addresses,
  cardData,
  sendRewardOtp,
  submitOrder,
} from '../../slice/reward.thunk';
import RewardTableComponent from '../../component/reward-table';
import showAlert from '../../../../../component/alert';
import OTPModel from '../../component/otp-verification';
import {cartDetail} from '../../services';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const SelectAddress: React.FC<ISelectAddress> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const headers = [
    {key: 'denominations', value: 'Value'},
    {key: 'qty', value: 'Qty'},
    {key: 'points', value: 'Points'},
  ];
  const userDetail: any = useSelector((state: any) => state.AuthSlice.user);
  const [cardDetail, setCardDetail] = useState<any>();
  const [cardItem, setCardItem] = useState<any>();
  const [selectedAddress, setSelectedAddress] = useState<number>();
  const [addList, setAddressList] = useState<any>([]);
  const dispatch = useDispatch<AppDispatch>();
  const [modalProps, setModalProps] = useState<any>({});
  const [isOtpModal, setIsOtpModal] = useState<boolean>(false);
  const [disableAfterOrderPlaced, setDisableAfterOrderPlaced] =
    useState<boolean>(false);

  useEffect(() => {
    navigation.addListener('focus', () => {
      getCartData();
    });
  }, []);

  const getCartData = async () => {
    const res: any = await dispatch(cardData(userDetail?.user_id));
    console.log('cartdata::::', res.payload.data);
    setCardDetail(res.payload.data);
    let data = [
      ...res.payload.data.Physical_products,
      ...res.payload.data.Egv_products,
    ];
    setCardItem(data);
    if (res.payload.data.Physical_products.length != 0) {
      ListAddress();
    }
  };

  const ListAddress = async () => {
    const res = await dispatch(addresses(userDetail?.user_id));
    console.log('address::::', res.payload.data);
    setAddressList(res?.payload?.data);
  };

  const addAddress = () => {
    navigation.navigate('AddAddress');
  };

  const generateOtp = async () => {
    if (
      (selectedAddress === null || selectedAddress === undefined) &&
      cardDetail?.Physical_products.length != 0
    ) {
      displayAlert('please select the address');
      return;
    }
    const data = {
      mobile: userDetail?.mobile,
    };
    setModalProps(data);
    const res = await dispatch(sendRewardOtp({}));
    console.log('otpres::::', res.payload.data);
    if (res.payload.data) {
      setIsOtpModal(true);
    }
    // placeOrder()
  };

  const placeOrder = async () => {
    setDisableAfterOrderPlaced(true);
    console.log('selectedAddress', selectedAddress);
    let payload = {
      id: userDetail?.user_id,
      otp: 123456,
      address: selectedAddress ? selectedAddress : '',
      address_id: selectedAddress ? selectedAddress : '',
      program_id: 1,
    };
    console.log(payload);
    const res: any = await dispatch(submitOrder(payload));
    console.log('rewardsuccess', res.payload.data);
    if (res.payload.data) {
      navigation.navigate('RewardSuccess', {...res.payload.data});
    } else {
      setDisableAfterOrderPlaced(true);
    }
  };

  const addressSelect = (value: number) => {
    setSelectedAddress(value);
  };

  const displayAlert = (message: any) => {
    showAlert({
      title: 'Reward',
      message: message,
      cancelBtnText: 'OK',
    });
  };

  const closeModel = (value: any) => {
    setIsOtpModal(false);
    if (value == 'success') {
      placeOrder();
    }
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Order Summary" isWhite={false} />
      <ScrollView style={styles.pageView} showsVerticalScrollIndicator={false}>
        <FlatList
          data={cardItem}
          renderItem={({item}) => {
            return (
              <View style={styles.cartItem}>
                <Image source={{uri: item?.image1}} style={styles.cartImg} />
                <Text style={styles.productName}>{item?.name}</Text>
                <RewardTableComponent
                  headers={headers}
                  data={item?.Denomination}
                />
              </View>
            );
          }}
        />

        {cardDetail?.Physical_products.length !== 0 && (
          <View>
            <View style={styles.addshoppeingAddress}>
              <Text style={styles.label}>Shipping Address</Text>
              {/* <CustomButton title="Add Address" onPress={addAddress} buttonStyle={styles.addAddressBtn} textStyle={styles.addAddressBtnText} /> */}
              <TouchableOpacity
                onPress={addAddress}
                style={styles.addAddressBtn}>
                <Text style={styles.addAddressBtnText}>Add New Address</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={addList}
              contentContainerStyle={{paddingVertical: 10}}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={styles.addressCard}
                    onPress={() => addressSelect(item?.shipping_id)}>
                    <View style={styles.radioWrapper}>
                      <View style={styles.radiobutton}>
                        <View
                          style={
                            selectedAddress == item?.shipping_id
                              ? styles.radioCircle
                              : styles.unselectradioCircle
                          }></View>
                      </View>
                    </View>
                    <View style={styles.addressWrapper}>
                      <Text style={styles.name}>
                        {' '}
                        {item?.shipping_firstname}{' '}
                      </Text>
                      <Text style={styles.address}>
                        {item?.shipping_address}, {item?.pincode}
                      </Text>
                      <Text style={styles.address}>
                        {item?.state_name}, {item?.city}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        )}
        <View style={styles.PointWrapper}>
          <View style={styles.pointTyle}>
            <View style={styles.headingWrapper}>
              <Text style={styles.heading}>Available Points Balance</Text>
            </View>
            <View style={styles.valueWrapper}>
              <Images.Svg.PointsStarWhite />
              <Text style={styles.value}>
                {cardDetail?.balance == null ? '0' : cardDetail?.balance}
              </Text>
            </View>
          </View>
          {/* <View style={styles.pointTyle}>
                        <View style={styles.headingWrapper}>
                            <Text style={styles.heading}>Redeemed Points</Text>
                        </View>
                        <View style={styles.valueWrapper}>
                            <Images.Svg.PointsStarWhite />
                            <Text style={styles.value}>
                                {cardDetail?.product_points == null ? '0' : cardDetail?.product_points}
                            </Text>
                        </View>
                    </View> */}
          {/* <View style={styles.pointTyle}>
                        <View style={styles.headingWrapper}>
                            <Text style={styles.heading}>TDS in Points(10%)</Text>
                        </View>
                        <View style={styles.valueWrapper}>
                            <Images.Svg.PointsStarWhite />
                            <Text style={styles.value}>
                                {cardDetail?.TDS == null ? '0' : cardDetail?.TDS}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.pointTyle}>
                        <View style={styles.headingWrapper}>
                            <Text style={styles.heading}>TDS in INR(10%)</Text>
                        </View>
                        <View style={styles.valueWrapper}>
                            <Images.Svg.PointsStarWhite />
                            <Text style={styles.value}>
                                {cardDetail?.tds_inr == null ? '0' : cardDetail?.tds_inr}
                            </Text>
                        </View>
                    </View> */}
          <View style={styles.pointTyle}>
            <View style={styles.headingWrapper}>
              <Text style={styles.heading}>Ordered Points</Text>
            </View>
            <View style={styles.valueWrapper}>
              <Images.Svg.PointsStarWhite />
              <Text style={styles.value}>
                {cardDetail?.total_points == null
                  ? '0'
                  : cardDetail?.total_points}
              </Text>
            </View>
          </View>
        </View>
        <CustomButton
          title="Place Order"
          onPress={generateOtp}
          buttonStyle={styles.buttonStyle}
          textStyle={styles.textStyle}
          disabled={disableAfterOrderPlaced}
        />
        {/* disabled={true} */}
      </ScrollView>
      <OTPModel
        modalVisible={isOtpModal}
        onCloseModal={e => closeModel(e)}
        modalProps={modalProps}
      />
    </SafeAreaView>
  );
};

export default SelectAddress;
