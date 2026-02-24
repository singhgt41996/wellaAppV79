import {
  FlatList,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import CustomHeader from '../../../../../component/header';
import {Image} from 'react-native-svg';
import Images from '../../../../../assets';
import {ISchemeList} from './types';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {useEffect, useMemo, useState} from 'react';
import {schemeDetail} from '../../slice/scheme.thunk';
import Text from '../../../../../component/text';
import FastImage from 'react-native-fast-image';
import NoData from '../../../../../component/no-data';
import RenderHTML, {defaultSystemFonts} from 'react-native-render-html';
import {
  GenerateHTML,
  tagsStyles,
} from '../../../../../services/html/generate-html';
import {useAppTheme} from '../../../../../constants/theme';

// Add custom fonts to system fonts list for RenderHTML
const systemFonts = [
  ...defaultSystemFonts,
  'AspiraWide-Light',
  'AspiraWide-Regular',
  'AspiraWide-Medium',
  'AspiraWide-Bold',
];

const SchemeList: React.FC<ISchemeList> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const [schemes, setSchemes] = useState<any>();
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  const salonPerformace = useSelector(
    (state: any) => state.SalonPerformance.value,
  );
  const {width} = useWindowDimensions();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getScheme();
    });
    return unsubscribe;
  }, [navigation]);

  const getScheme = async () => {
    const userId =
      userDetail?.user_role_id == 10
        ? salonPerformace?.id
        : userDetail?.user_id;
    const res: any = await dispatch(schemeDetail(userId));
    console.log('shceme:::::', res.payload.data);
    setSchemes(res.payload.data);
  };

  const viewDetail = (item: any) => {
    // navigation.navigate('SchemeDetail', { ...item })
    console.log(item);
    navigation.navigate('ViewSchemeImg', {...item});
  };
  const getHtml = (value: any) => {
    const res = GenerateHTML(value);
    return res;
  };

  return (
    <SafeAreaView style={styles.containter} edges={['top']}>
      <CustomHeader title="Scheme Communication" isWhite={false} />
      <View style={styles.page_view}>
        <FlatList
          data={schemes}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{}}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item}) => {
            return (
              <Pressable onPress={() => viewDetail(item)}>
                <View style={styles.scheme_wrapper}>
                  <View>
                    <View style={styles.img_wrapper}>
                      <FastImage
                        style={styles.schemeImg}
                        source={{
                          uri: item?.scheme_banner || 'fallback_image_url',
                          priority: FastImage.priority.normal,
                        }}
                        resizeMode={FastImage.resizeMode.stretch}
                      />
                    </View>
                  </View>
                  <View style={styles.top_wrapper}>
                    <Text style={styles.start_wrapper}>
                      Start Date: {item?.start_date}
                    </Text>
                    <Text style={styles.end_wrapper}>
                      End Date: {item?.end_date}
                    </Text>
                  </View>
                  <View style={styles.middile_wrapper}>
                    <View style={styles.prodoct_detial}>
                      <Text style={styles.title}>{item?.scheme_name}</Text>
                      {/* <Text style={styles.discription}>
                        {item?.scheme_detail_desc}
                      </Text> */}

                      <RenderHTML
                        contentWidth={width}
                        source={{html: item?.scheme_detail_desc || ''}}
                        systemFonts={systemFonts}
                        baseStyle={{
                          fontFamily: 'AspiraWide-Light',
                          fontSize: 12,
                          lineHeight: 15,
                          color: '#000000',
                        }}
                        tagsStyles={{
                          body: {
                            color: '#000000',
                          },
                          p: {
                            fontFamily: 'AspiraWide-Light',
                            fontSize: 12,
                            lineHeight: 15,
                            marginBottom: 2,
                            color: '#000000',
                          },
                          div: {
                            fontFamily: 'AspiraWide-Light',
                            fontSize: 12,
                            lineHeight: 15,
                            marginBottom: 2,
                            color: '#000000',
                          },
                          span: {
                            fontFamily: 'AspiraWide-Light',
                            fontSize: 12,
                            lineHeight: 15,
                            color: '#000000',
                          },
                          li: {
                            fontFamily: 'AspiraWide-Light',
                            fontSize: 12,
                            lineHeight: 15,
                            marginBottom: 2,
                            color: '#000000',
                          },
                          ul: {
                            paddingLeft: 15,
                            marginBottom: 2,
                            color: '#000000',
                          },
                        }}
                        defaultTextProps={{
                          style: {
                            fontFamily: 'AspiraWide-Light',
                            fontSize: 12,
                            lineHeight: 15,
                            color: '#000000',
                          },
                        }}
                      />
                    </View>
                  </View>
                  {/* <View style={styles.Bottom_wrapper}>
                                    <Text style={styles.start_wrapper}>
                                    </Text>
                                    <Text style={styles.end_wrapper} >
                                        More
                                    </Text>
                                </View> */}
                </View>
              </Pressable>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default SchemeList;
