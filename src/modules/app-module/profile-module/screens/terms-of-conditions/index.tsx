import React, {useEffect, useState} from 'react';
import {ITearmOfCondition} from './types';
import {Pressable, ScrollView, useWindowDimensions, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import {useAppTheme} from '../../../../../constants/theme';
import Images from '../../../../../assets';
import CustomHeader from '../../../../../component/header';
import WebView from 'react-native-webview';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {tearmsAndCondition} from '../../slice/user-profile.thunk';
import RenderHTML from 'react-native-render-html';
import {
  GenerateHTML,
  tagsStyles,
} from '../../../../../services/html/generate-html';
import Text from '../../../../../component/text';

function TearmOfCondition(props: ITearmOfCondition): React.JSX.Element {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const [htmlContent, setHtmlContent] = useState<any>({});
  const {width} = useWindowDimensions();
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  useEffect(() => {
    getTearmConditon();
  }, []);

  const getTearmConditon = async () => {
    const data = {
      mobile_no: userDetail.mobile,
    };
    const res: any = await dispatch(tearmsAndCondition(data));
    console.log('terms::::', res.payload);
    setHtmlContent(res.payload.data[0]);
  };

  const getHtml = (value: any) => {
    const res = GenerateHTML(value);
    return res;
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="Terms and Conditions" isWhite={false} />
      <View
        style={{
          backgroundColor: theme.white,
          paddingVertical: 10,
          paddingHorizontal: 16,
        }}>
        <Text style={styles.heading}>Terms and Conditions</Text>
      </View>
      <ScrollView style={styles.pageView}>
        {htmlContent?.content && (
          <View style={styles.data_wrapper}>
            <RenderHTML
              contentWidth={width}
              source={getHtml(htmlContent?.content)}
              tagsStyles={tagsStyles}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

export default TearmOfCondition;
