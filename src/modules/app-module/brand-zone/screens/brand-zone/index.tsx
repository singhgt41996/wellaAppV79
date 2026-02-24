import {
  FlatList,
  Image,
  Linking,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import {useEffect, useState} from 'react';
import Images from '../../../../../assets';
import {IBrandZone} from './types';
import CustomHeader from '../../../../../component/header';
import {brandData} from '../../slice/brand.thunk';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import WebView from 'react-native-webview';
import Share from 'react-native-share';
import moment from 'moment';
import Text from '../../../../../component/text';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const BrandZone: React.FC<IBrandZone> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [selectTab, SetSelectTab] = useState('Videos');
  const dispatch = useDispatch<AppDispatch>();
  const [tabsData, setTabsData] = useState<any>([]);
  const [slideData, setSlideData] = useState<any>([]);

  const videoClick = (value: any) => {
    if (selectTab == 'Videos') {
      navigation.navigate('BrandVideo', {value});
    } else {
      console.log(value);
      if (value.video_url) {
        Linking.openURL(value.video_url).catch(err =>
          console.error('An error occurred', err),
        );
      }
    }
  };

  useEffect(() => {
    changeTab('Videos');
  }, []);

  const getBrandDatail = async (value: any) => {
    setTabsData([]);
    setSlideData([]);
    console.log('WERTYUYTRE');
    const res: any = await dispatch(brandData(value));
    console.log('brandzone:::', res.payload.data);
    const tabsData = res?.payload?.data.filter((e: any) => e.is_slide != 1);
    const slideData = res?.payload?.data.filter((e: any) => e.is_slide == 1);
    setTabsData(tabsData);
    setSlideData(slideData);
  };
  const changeTab = (value: any) => {
    SetSelectTab(value);
    value == 'Videos' && getBrandDatail(1);
    value == 'News' && getBrandDatail(2);
    value == 'Blogs' && getBrandDatail(3);
  };

  const shareContent = async (value: any) => {
    console.log('share::::');
    const shareOptions = {
      // title: 'Share',
      message: `${value.brand_name}`,
      url: `${value.brand_image}`, // URL to share, or you can use 'path' for local files
      // social: Share.Social.WHATSAPP, // Optional, specify the social media platform to use
    };

    try {
      await Share.open(shareOptions);
    } catch (error) {
      console.error('Error sharing content:', error);
    }
  };

  const formatDate = (value: any) => {
    return moment(value).format('MMMM DD, YYYY');
  };

  const getHtml = (value: any) => {
    return `
               <!DOCTYPE html>
               <html>
                 <head>
                   <title>My WebView </title>
                   <style>
                     p {
                      color: #000000;
                       font-size:45px;
                       }
                   </style>
                 </head>
                 <body>
                    ${value}
                 </body>
               </html>
            `;
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Brand Zone" isWhite={false} />
      <ScrollView style={styles.page_view} showsVerticalScrollIndicator={false}>
        <View style={styles.top_wrapper}></View>
        <View style={styles.bottom_wrapper}>
          <View style={styles.tabs_wrapper}>
            <Pressable
              style={[
                styles.tabs,
                selectTab == 'Videos' ? styles.tab_selected : styles.tabs,
              ]}
              onPress={() => changeTab('Videos')}>
              <Text style={styles.tabs_text}>Videos</Text>
            </Pressable>
            <Pressable
              style={[
                styles.tabs,
                selectTab == 'News' ? styles.tab_selected : styles.tabs,
              ]}
              onPress={() => changeTab('News')}>
              <Text style={styles.tabs_text}>News </Text>
            </Pressable>
            <Pressable
              style={[
                styles.tabs,
                selectTab == 'Blogs' ? styles.tab_selected : styles.tabs,
              ]}
              onPress={() => changeTab('Blogs')}>
              <Text style={styles.tabs_text}>Blogs </Text>
            </Pressable>
          </View>
        </View>
        {selectTab == 'Blogs' && (
          <View>
            <FlatList
              data={slideData}
              renderItem={({item}) => {
                return (
                  <TouchableOpacity
                    style={styles.brand_wrapper}
                    key={item?.id}
                    onPress={() => videoClick(item)}>
                    <Image
                      source={{uri: item?.brand_image}}
                      style={styles.slideImg}
                    />
                    <Text style={styles.scrollDate}>
                      {formatDate(item?.start_date)}
                    </Text>
                    <Text style={styles.scrollBrandName}>
                      {item?.brand_name}
                    </Text>
                    <TouchableOpacity
                      style={{
                        width: 20,
                        height: 20,
                        alignSelf: 'flex-end',
                        position: 'absolute',
                        top: 15,
                        right: 15,
                      }}
                      onPress={e => {
                        e.stopPropagation();
                        shareContent(item);
                      }}>
                      <Images.Svg.ShareWhite height={20} width={20} />
                    </TouchableOpacity>
                    {/* <Images.Svg.blogImage /> */}
                  </TouchableOpacity>
                );
              }}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        )}

        <View style={styles.lableWrapper}>
          <Text style={styles.lableText}>Latest {selectTab}</Text>
        </View>
        <FlatList
          data={tabsData}
          contentContainerStyle={{}}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item}) => {
            return (
              <TouchableOpacity onPress={() => videoClick(item)} key={item?.id}>
                <View style={styles.news_tile}>
                  <View style={styles.news_img_wrapper}>
                    <Image
                      source={{uri: item?.brand_image}}
                      style={styles.thmbnil}
                    />
                  </View>
                  <View style={styles.news_text_wrapper}>
                    <TouchableOpacity
                      style={{width: 20, height: 20, alignSelf: 'flex-end'}}
                      onPress={e => {
                        e.stopPropagation();
                        shareContent(item);
                      }}>
                      <Images.Svg.ShateGray height={20} width={20} />
                    </TouchableOpacity>
                    <Text style={styles.news_date}>
                      {formatDate(item?.start_date)}
                    </Text>
                    <Text style={styles.news_text} numberOfLines={3}>
                      {item?.brand_name}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default BrandZone;
