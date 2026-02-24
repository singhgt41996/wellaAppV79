import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {Image, ScrollView, View} from 'react-native';
import {IRewardProductDetail} from './types';
import {getStyles, getTagsStyles} from './styles';
import Images from '../../../../../assets';
import CustomButton from '../../../../../component/button';
import {cardData, products} from '../../slice/reward.thunk';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {useEffect, useRef, useState} from 'react';
import {useWindowDimensions} from 'react-native';
import RenderHtml from 'react-native-render-html';
import {GenerateHTML} from '../../../../../services/html/generate-html';
import AddDenomination from '../../component/add-denomination';
import Text from '../../../../../component/text';
import RewardTableComponent from '../../component/reward-table';
import {useAppTheme} from '../../../../../constants/theme';

const RewardProductDetail: React.FC<IRewardProductDetail> = ({
  navigation,
  route,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const tagsStyles = getTagsStyles(theme);
  const routerData: any = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const [productData, setProductData] = useState<any>({});
  const {width} = useWindowDimensions();
  const [isDinominationModal, setDinominationModal] = useState<boolean>(false);
  const [cart, setCart] = useState<any>([]);
  const headers = [
    {key: 'denomination', value: 'Value'},
    {key: 'points', value: 'Points'},
  ];

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getRewardProduct();
      getCartData();
    });
    return unsubscribe;
  }, []);

  const getCartData = async () => {
    const res: any = await dispatch(cardData(routerData?.user_id));
    console.log('cartdata::::', res.payload.data);
    let data = [
      ...res.payload.data.Physical_products,
      ...res.payload.data.Egv_products,
    ];
    setCart(data);
  };
  const addToCart = () => {
    setDinominationModal(true);
  };

  const checkout = () => {
    // navigation.navigate('RewardSuccess')
    navigation.navigate('Cart');
  };

  const closeModal = (value: any) => {
    console.log('dinominationModal:::::', value);
    setDinominationModal(false);
    if (value == 'success') {
      checkout();
    }
    getCartData();
  };

  const getRewardProduct = async () => {
    const res: any = await dispatch(products(routerData));
    console.log(res.payload.data.Physical_products);
    if (routerData.product_type == 1) {
      setProductData(res.payload.data.EGV_products[0]);
    } else {
      setProductData(res.payload.data.Physical_products[0]);
    }
    console.log('productdata::::', res.payload.data.Physical_products);
  };

  const getHtml = (html: any) => {
    const res: any = GenerateHTML(html);
    return res;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader
        title={
          routerData?.product_type == 1
            ? 'Gift Card'
            : routerData?.product_type == 2
            ? 'Merchandise'
            : 'Rewards'
        }
        isWhite={false}
      />
      <ScrollView style={styles.pageView} showsVerticalScrollIndicator={false}>
        <View style={styles.imgWrapper}>
          <Image source={{uri: productData?.image1}} style={styles.img} />
        </View>
        <Text style={styles.productName}>{productData?.name}</Text>
        {routerData?.user_role_id == 10 && productData?.Denomination && (
          <View style={styles.commonHtmlWrapper}>
            <Text style={styles.generalHeading}>Denomination</Text>
            <RewardTableComponent
              headers={headers}
              data={productData?.Denomination}
              iconColumn={headers.findIndex(header => header.key === 'icon')}
            />
          </View>
        )}
        {productData?.desc && (
          <View style={styles.commonHtmlWrapper}>
            <Text style={styles.generalHeading}>How to redeem</Text>
            <RenderHtml
              contentWidth={width}
              source={getHtml(productData?.desc)}
              tagsStyles={tagsStyles}
            />
          </View>
        )}
        {productData?.terms_and_conditions && (
          <View style={[styles.commonHtmlWrapper, styles.pb200]}>
            <Text style={styles.generalHeading}>Terms & conditions</Text>
            <RenderHtml
              contentWidth={width}
              source={getHtml(productData?.terms_and_conditions)}
              tagsStyles={tagsStyles}
            />
          </View>
        )}
      </ScrollView>
      {routerData?.user_role_id == 11 && (
        <View style={styles.buttonWrapper}>
          <CustomButton
            title="Add To Cart"
            buttonStyle={styles.button}
            textStyle={styles.buttonText}
            onPress={addToCart}
          />
          {cart.length != 0 && (
            <CustomButton
              title="Proceed to Checkout"
              buttonStyle={styles.button}
              textStyle={styles.buttonText}
              onPress={checkout}
            />
          )}
        </View>
      )}
      {isDinominationModal && (
        <AddDenomination
          modalVisible={isDinominationModal}
          onCloseModal={closeModal}
          modalProps={{
            ...productData,
            user_id: routerData?.user_id,
            selected_item: routerData?.selected_item,
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default RewardProductDetail;
