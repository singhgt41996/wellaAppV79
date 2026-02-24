import React, {useEffect, useState} from 'react';
import {IPrivacyPolicy} from './types';
import {
  Dimensions,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import {useAppTheme} from '../../../../../constants/theme';
import Images from '../../../../../assets';
import CustomHeader from '../../../../../component/header';
import WebView from 'react-native-webview';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {tearmsAndCondition} from '../../slice/user-profile.thunk';
import {
  GenerateHTML,
  tagsStyles,
} from '../../../../../services/html/generate-html';
import RenderHtml from 'react-native-render-html';
import Text from '../../../../../component/text';

const PrivacyPolicy: React.FC<IPrivacyPolicy> = () => {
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
    setHtmlContent(res.payload.data[3]);
  };

  const getHtml = (value: any) => {
    const res = GenerateHTML(value);
    return res;
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="Privacy Policy" isWhite={false} />
      <View
        style={{
          backgroundColor: theme.white,
          paddingVertical: 10,
          paddingHorizontal: 16,
        }}>
        <Text style={styles.heading}>Privacy Policy</Text>
      </View>
      <ScrollView style={styles.pageView}>
        {htmlContent?.file_url && (
          <RenderHtml
            contentWidth={width}
            source={getHtml(htmlContent?.file_url)}
            tagsStyles={tagsStyles}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PrivacyPolicy;
