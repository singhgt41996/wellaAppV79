import React, {useEffect, useState} from 'react';
import {ITerms} from './types';
import {
  Pressable,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import {useDispatch, useSelector} from 'react-redux';
import RenderHTML from 'react-native-render-html';
import {AppDispatch} from '../../../../redux-store';
import {tearmsAndCondition} from '../../../app-module/profile-module/slice/user-profile.thunk';
import {
  GenerateHTML,
  tagsStyles,
} from '../../../../services/html/generate-html';
import CustomHeader from '../../../../component/header';
import Text from '../../../../component/text';
import CustomButton from '../../../../component/button';
import Images from '../../../../assets';
import {setToken} from '../../slice/index.slice';
import {acceptTermsandCondition} from '../../slice/auth.thunk';
import {analyticsService} from '../../../../hooks/track-screen';
import {STATIC_THEME} from '../../../../constants';

const Terms: React.FC<ITerms> = ({navigation, route}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [htmlContent, setHtmlContent] = useState<any>({});
  const {width} = useWindowDimensions();
  const [isTerms, setIsTerms] = useState<boolean>(false);
  const routerData = route.params;
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  const needsSchemaSelection = useSelector(
    (state: any) => state.AuthSlice.needsSchemaSelection,
  );

  useEffect(() => {
    getTearmConditon();
  }, []);

  const getTearmConditon = async () => {
    const data = {
      mobile_no: userDetail.mobile,
    };
    const res: any = await dispatch(tearmsAndCondition(data));
    setHtmlContent(res.payload.data[0]);
  };

  const getHtml = (value: any) => {
    const res = GenerateHTML(value);
    return res;
  };

  const acceptTerms = () => {
    setIsTerms(!isTerms);
  };

  const submitTerms = async () => {
    const payload = {
      is_terms_accept: 1,
      is_video_watched: '',
      user_id: routerData?.user_id,
      program_id: 1,
    };
    const res = await dispatch(acceptTermsandCondition(payload));
    console.log('terms:::', res?.payload);
    if (res?.payload) {
      // Set user ID for analytics when user completes login flow
      if (userDetail?.mobile) {
        await analyticsService.setUserId(userDetail.mobile);
      }

      // Check if SR user needs to select schema before going to dashboard
      if (needsSchemaSelection) {
        console.log(
          '📋 Navigating to SchemaSelector for SR with multiple schemas',
        );
        navigation.navigate('SchemaSelector', {fromLogin: true});
      } else {
        // For single schema users (Owner/Manager/SR with 1 schema)
        // Set token to trigger navigation to app stack
        console.log(
          '✅ Single schema user - setting token to navigate to dashboard',
        );
        dispatch(setToken(routerData?.access_token));
      }
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="Terms and Conditions" isWhite={false} />
      <View
        style={{
          backgroundColor: STATIC_THEME.white,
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
            <TouchableOpacity
              style={styles.acceptWrapper}
              onPress={acceptTerms}>
              <View style={styles.checkWrapper}>
                <View
                  style={isTerms ? styles.selectedCheckBox : styles.checkBox}>
                  <Images.Svg.CheckIcon height={20} width={20} />
                </View>
              </View>
              <Text style={styles.termsText}>
                I accept the terms and conditions.
              </Text>
            </TouchableOpacity>

            <CustomButton
              title="Submit"
              onPress={submitTerms}
              buttonStyle={styles.customButton}
              textStyle={styles.customButtonText}
              disabled={!isTerms}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Terms;
