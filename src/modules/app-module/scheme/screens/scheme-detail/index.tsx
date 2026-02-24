import {FlatList, Pressable, ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './style';
import CustomHeader from '../../../../../component/header';
import {useAppTheme} from '../../../../../constants/theme';
import {Image} from 'react-native-svg';
import Images from '../../../../../assets';
import {ISchemeDetail} from './types';
import {useState} from 'react';
import Text from '../../../../../component/text';
import FastImage from 'react-native-fast-image';
import NoData from '../../../../../component/no-data';

const SchemeDetail: React.FC<ISchemeDetail> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [selectTab, SetSelectTab] = useState('sku');
  const routerDetails = route.params;
  console.log('routerDetals', routerDetails);
  return (
    <SafeAreaView style={styles.containter}>
      <CustomHeader title="Scheme Communication" isWhite={false} />
      <ScrollView style={styles.page_view}>
        <View style={styles.scheme_wrapper}>
          <View>
            <View style={styles.img_wrapper}>
              {/* <Images.Svg.SchemeImage /> */}
              <FastImage
                style={styles.schemeImg}
                source={{
                  uri: routerDetails?.scheme_banner,
                  priority: FastImage.priority.normal,
                }}
                resizeMode={FastImage.resizeMode.stretch}
              />
            </View>
          </View>
          <View style={styles.top_wrapper}>
            <Text style={styles.start_wrapper}>
              Start Date: {routerDetails?.start_date}
            </Text>
            <Text style={styles.end_wrapper}>
              End Date: {routerDetails?.end_date}
            </Text>
          </View>
          <View style={styles.middile_wrapper}>
            <View style={styles.prodoct_detial}>
              <Text style={styles.title}>{routerDetails?.scheme_name}</Text>
              <Text style={styles.discription}>
                {routerDetails?.scheme_detail_desc}
              </Text>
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

        <View style={styles.tabs_wrapper}>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'sku' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('sku')}>
            <Text style={styles.tabs_text}>Participating SKU</Text>
          </Pressable>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'description' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('description')}>
            <Text style={styles.tabs_text}>Description</Text>
          </Pressable>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'eligibility' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('eligibility')}>
            <Text style={styles.tabs_text}>Eligibility</Text>
          </Pressable>
          <Pressable
            style={[
              styles.tabs,
              selectTab == 'terms' ? styles.tab_selected : styles.tabs,
            ]}
            onPress={() => SetSelectTab('terms')}>
            <Text style={styles.tabs_text}>T & C</Text>
          </Pressable>
        </View>

        {selectTab == 'sku' && (
          <View style={styles.detail}>
            <Text style={styles.heading}>Participating SKU</Text>
            <FlatList
              data={routerDetails?.sku_details}
              renderItem={({item, index}) => {
                return (
                  <View style={styles?.skuWrapper}>
                    {/* <Text style={styles.info}>
                                        {item?.sku}
                                    </Text> */}
                    <Text style={styles.info}>
                      {`${index + 1} ) `} {item?.brand_name}
                    </Text>
                  </View>
                );
              }}
            />
          </View>
        )}
        {selectTab == 'description' && (
          <View style={styles.detail}>
            <Text style={styles.heading}>Description</Text>
            <Text style={styles.info}>{routerDetails?.scheme_detail_desc}</Text>
          </View>
        )}
        {selectTab == 'eligibility' && (
          <View style={styles.detail}>
            <Text style={styles.heading}>Eligibility</Text>
            <Text style={styles.info}>
              {routerDetails?.scheme_detail_eligibility}
            </Text>
          </View>
        )}
        {selectTab == 'terms' && (
          <View style={styles.detail}>
            <Text style={styles.heading}>T & C</Text>
            <Text style={styles.info}>{routerDetails?.scheme_detail_tnc}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SchemeDetail;
