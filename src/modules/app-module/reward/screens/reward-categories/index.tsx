import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {IRewardCategory} from './types';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {category} from '../../slice/reward.thunk';
import FastImage from 'react-native-fast-image';
import Text from '../../../../../component/text';
import RewardHeader from '../../component/reward-header';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const RewardCategory: React.FC<IRewardCategory> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [selectTab, SetSelectTab] = useState('egv');
  const dispatch = useDispatch<AppDispatch>();
  const [categoryData, setCategoryData] = useState<any>([]);
  const userDetail = useSelector((state: any) => state.AuthSlice.user);

  const categoryClick = (item: any) => {
    console.log('item :::', item);
    navigation.navigate('RewardProduct', {...item, selected_item: selectTab});
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      categoryList();
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    categoryList();
  }, [selectTab]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      SetSelectTab('egv');
    });
    return unsubscribe;
  }, [navigation]);

  const categoryList = async () => {
    const type =
      selectTab == 'egv'
        ? 1
        : selectTab == 'merchandise'
        ? 2
        : selectTab == 'voucher'
        ? 4
        : 1;
    console.log('type:::', type);
    const res: any = await dispatch(category(type));
    console.log('rewardcategory:::', res.payload.data);
    setCategoryData(res.payload.data);
  };

  const goBack = () => {
    // Check if we can go back in the current stack
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // If no screens to go back to, navigate to Main (Tabs) with Dashboard
      navigation.navigate('Main', {screen: 'Dashboard'});
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <RewardHeader
        title="Reward"
        isWhite={false}
        onBack={goBack}
        iscart={userDetail?.user_role_id == 11}
      />
      <View style={styles.pageView}>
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
              GIFT CARD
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

        <FlatList
          data={categoryData}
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
                onPress={() => categoryClick(item)}
                key={item?.id}>
                {/* <Image source={{ uri: item?.image_path }} style={styles.categoryImg} /> */}
                <FastImage
                  style={styles.categoryImg}
                  source={{
                    uri: item?.image_path, // Replace with your image URL
                    priority: FastImage.priority.normal, // Optional: Set the image loading priority
                  }}
                  resizeMode={FastImage.resizeMode.stretch} // Optional: Set how the image should be resized
                />
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default RewardCategory;
