import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {FlatList, Image, ScrollView, View} from 'react-native';
import {ICart} from './types';
import {getStyles} from './styles';
import TableComponent from '../../../../../component/table';
import Images from '../../../../../assets';
import CustomButton from '../../../../../component/button';
import {useCallback, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {cardData, cardItemDelete} from '../../slice/reward.thunk';
import RewardTableComponent from '../../component/reward-table';
import Text from '../../../../../component/text';
import NoData from '../../../../../component/no-data';
import {useFocusEffect} from '@react-navigation/native';
import {useAppTheme} from '../../../../../constants/theme';

const Cart: React.FC<ICart> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const headers = [
    {key: 'denominations', value: 'Value'},
    {key: 'qty', value: 'Qty'},
    {key: 'total_points', value: 'Points'},
    {key: 'icon', value: 'Remove'},
  ];
  const userDetail: any = useSelector((state: any) => state.AuthSlice.user);
  const [cardDetail, setCardDetail] = useState<any>();
  const [cardItem, setCardItem] = useState<any>();

  const dispatch = useDispatch<AppDispatch>();

  // Use useFocusEffect to refresh cart data every time screen is focused
  useFocusEffect(
    useCallback(() => {
      getCartData();
    }, []),
  );

  const getCartData = async () => {
    setCardDetail({});
    setCardItem([]);
    const res: any = await dispatch(cardData(userDetail?.user_id));
    console.log('cartdata::::', res.payload.data);
    setCardDetail(res.payload.data);
    let data = [
      ...res.payload.data.Physical_products,
      ...res.payload.data.Egv_products,
    ];
    setCardItem(data);
    console.log('cardData::::', cardDetail[0].Denomination);
  };

  const deleteItem = async (denominations: any, product: any) => {
    const payload = {
      product_id: product.product_id,
      uid: userDetail?.user_id,
      denomination_id: denominations.denomination_id,
      denominations: denominations.denominations,
      cancel_qty: denominations.qty,
      reduce_points: denominations.points * denominations.qty,
      program_id: 1,
    };
    console.log('payload:::', denominations);
    const res: any = await dispatch(cardItemDelete(payload));
    console.log(res.payload.data);
    if (res.payload.data) getCartData();
  };

  const placeOrder = () => {
    navigation.navigate('SelectAddress');
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Cart" isWhite={false} />
      <ScrollView style={styles.pageView} showsVerticalScrollIndicator={false}>
        <FlatList
          data={cardItem}
          contentContainerStyle={{}}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item}) => {
            return (
              <View style={styles.cartItem}>
                <Image source={{uri: item?.image1}} style={styles.cartImg} />
                <Text style={styles.productName}>{item?.name}</Text>
                <RewardTableComponent
                  headers={headers}
                  data={item?.Denomination}
                  onIconPress={(e: any) => deleteItem(e, item)}
                  iconColumn={headers.findIndex(
                    header => header.key === 'icon',
                  )}
                />
              </View>
            );
          }}
        />

        {cardItem?.length != 0 && (
          <View style={styles.footerWrapper}>
            <View style={styles.dataWrepper}>
              <Text style={styles.lable}>Cart Value:</Text>
              <Text style={styles.value}>
                {' '}
                <Images.Svg.RewardStar /> {cardDetail?.total_points}
              </Text>
            </View>
            <View style={styles.dataWrepper}>
              <Text style={styles.lable}>Balance Points:</Text>
              <Text style={styles.value}>
                {' '}
                <Images.Svg.RewardStar /> {cardDetail?.balance}
              </Text>
            </View>
            <CustomButton
              title="Proceed to Checkout"
              onPress={placeOrder}
              buttonStyle={styles.buttonStyle}
              textStyle={styles.textStyle}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Cart;
