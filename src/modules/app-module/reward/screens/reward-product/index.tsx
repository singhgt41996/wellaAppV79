import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {IRewardProduct} from './types';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import {useAppTheme} from '../../../../../constants/theme';
import CustomSearch from '../../../../../component/search';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {products} from '../../slice/reward.thunk';
import {useEffect, useState} from 'react';
import {validatePan} from '../../../enrollment-module/services';
import FastImage from 'react-native-fast-image';
import Text from '../../../../../component/text';
import {selectImage} from '../../../../../services/midea/gallery';
import NoData from '../../../../../component/no-data';

const RewardProduct: React.FC<IRewardProduct> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const routerData: any = route.params;
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  const [productData, setProductData] = useState<any>([]);
  const [search, setSearch] = useState('');
  const [completeData, setCompleteData] = useState([]);

  useEffect(() => {
    navigation.addListener('focus', () => {
      console.log('routerData', routerData);
      getRewardProduct();
    });
  }, []);

  const productDetail = (value: any) => {
    const param: any = {
      ...routerData,
      user_id: userDetail?.user_id,
      product_id: value?.product_id,
      user_role_id: userDetail?.user_role_id,
      selected_item: routerData?.selected_item,
    };
    navigation.navigate('RewardProductDetail', {...param});
  };

  const getRewardProduct = async () => {
    const payload: any = {
      ...routerData,
      user_id: userDetail?.user_id,
      product_id: '',
    };
    // console.log("payload", payload)
    const res = await dispatch(products(payload));
    console.log('product data:::::', res.payload.data.EGV_products);
    if (routerData.product_type == 1) {
      setProductData(res.payload.data.EGV_products);
      setCompleteData(res.payload.data.EGV_products);
    } else {
      setProductData(res.payload.data.Physical_products);
      setCompleteData(res.payload.data.Physical_products);
    }
  };

  const onSearch = (value: any) => {
    setSearch(value);
    console.log(completeData);
    const data = completeData.filter((e: any) =>
      e.name.toLowerCase().includes(value.toLowerCase()),
    );
    setProductData(data);
  };

  const renderItem = ({item}: any) => {
    // Safety check: Skip items with empty or missing Denomination array
    if (!item?.Denomination || item.Denomination.length === 0) {
      return null;
    }

    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => productDetail(item)}
        style={styles.product}>
        <Text style={styles.title} numberOfLines={1}>
          {item?.name}
        </Text>
        {/* <Image source={{ uri: item?.image1 }} style={styles.productImg} /> */}
        <FastImage
          style={styles.productImg}
          source={{
            uri: item?.image1, // Replace with your image URL
            priority: FastImage.priority.normal, // Optional: Set the image loading priority
          }}
          resizeMode={FastImage.resizeMode.contain} // Optional: Set how the image should be resized
        />
        {routerData.selected_item != 'voucher' && (
          <Text style={styles.price}>
            ₹{item?.Denomination[0].denomination}{' '}
            {routerData.selected_item == 'egv' &&
              `- ₹${
                item?.Denomination[item?.Denomination.length - 1].denomination
              }`}
          </Text>
        )}
        {routerData.selected_item != 'voucher' && (
          <View style={styles.infoWrapper}>
            <Images.Svg.RewardStar />
            <Text style={styles.infoText}>
              {item?.Denomination[0].points} points for minimum ₹
              {item?.Denomination[0].denomination} {item?.name}
            </Text>
          </View>
        )}
        {routerData.selected_item == 'voucher' && (
          <View style={styles.infoWrapper}>
            <Images.Svg.RewardStar />
            <Text style={styles.infoText}>{item?.Denomination[0].points}</Text>
          </View>
        )}
        {routerData.selected_item == 'voucher' && (
          <Text style={styles.wellaInfoText}>{item?.wella_desc}</Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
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
      <View style={styles.pageView}>
        <CustomSearch onChangeText={e => onSearch(e)} value={search} />

        <FlatList
          data={productData}
          columnWrapperStyle={{justifyContent: 'space-between'}}
          contentContainerStyle={{paddingBottom: 24}}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.product_id.toString()}
          ItemSeparatorComponent={() => {
            return <View style={{height: 12}} />;
          }}
          renderItem={renderItem}
          numColumns={2}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default RewardProduct;
