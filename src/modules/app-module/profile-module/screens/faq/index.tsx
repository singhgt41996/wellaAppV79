import React, {useEffect, useState} from 'react';
import {IFaq} from './types';
import {
  FlatList,
  Pressable,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles, tagsStyles} from './styles';
import {useAppTheme} from '../../../../../constants/theme';
import Images from '../../../../../assets';
import CustomHeader from '../../../../../component/header';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {faqs} from '../../slice/user-profile.thunk';
import WebView from 'react-native-webview';
import RenderHTML from 'react-native-render-html';
import {GenerateHTML} from '../../../../../services/html/generate-html';
import Text from '../../../../../component/text';
import NoData from '../../../../../component/no-data';

const Faq: React.FC<IFaq> = () => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [faqsData, setFaqData] = useState<any[]>([]);
  const dispatch = useDispatch<AppDispatch>();
  const {width} = useWindowDimensions();
  useEffect(() => {
    getFaq();
  }, []);

  const getFaq = async () => {
    const res: any = await dispatch(faqs());
    const updatedData = res.payload.data.map((item: any) => ({
      ...item,
      is_open: false,
    }));
    setFaqData(updatedData);
  };

  const handlePress = (id: number) => {
    setFaqData(prevData =>
      prevData.map(faq =>
        faq.id === id
          ? {...faq, is_open: !faq.is_open}
          : {...faq, is_open: false},
      ),
    );
  };

  const getHtml = (value: any) => {
    const res = GenerateHTML(value);
    return res;
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="FAQs" isWhite={false} />
      <View
        style={{
          backgroundColor: theme.white,
          paddingVertical: 10,
          paddingHorizontal: 16,
        }}>
        <Text style={styles.heading}>FAQs</Text>
      </View>
      <View style={styles.pageView}>
        {/* <View style={styles.headingWrapper}>
                    <Text style={styles.heading}>
                        FAQs
                    </Text>
                </View> */}

        <FlatList
          data={faqsData}
          contentContainerStyle={{paddingBottom: 20}}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item}) => {
            return (
              <View style={styles.faqWrapper} key={item.id}>
                <TouchableOpacity
                  onPress={() => handlePress(item.id)}
                  style={styles.questionContainer}>
                  <Text style={styles.question}>{item.question}</Text>
                  {item.is_open ? (
                    <Images.Svg.DownAero width={13} />
                  ) : (
                    <Images.Svg.RightAero width={30} />
                  )}
                </TouchableOpacity>
                {item.is_open && (
                  <View style={styles.answerContainer}>
                    <RenderHTML
                      contentWidth={width}
                      source={getHtml(item?.answer)}
                      tagsStyles={tagsStyles}
                    />
                  </View>
                )}
              </View>
            );
          }}
        />
        {/* {faqsData.map((faq: any) => (
                    <View style={styles.faqWrapper} key={faq.id}>
                        <TouchableOpacity onPress={() => handlePress(faq.id)} style={styles.questionContainer}>
                            <Text style={styles.question}>{faq.question}</Text>
                            <Images.Svg.RightAero />
                        </TouchableOpacity>
                        {faq.is_open && (
                            <View style={styles.answerContainer}>
                                <RenderHTML
                                    contentWidth={width}
                                    source={getHtml(faq?.answer)}
                                    tagsStyles={tagsStyles}
                                />

                            </View>
                        )}
                    </View>
                ))} */}
      </View>
    </SafeAreaView>
  );
};

export default Faq;
