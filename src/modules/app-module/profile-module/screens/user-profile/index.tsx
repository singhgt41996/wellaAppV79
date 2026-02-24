import React, {useEffect, useState} from 'react';
import {
  View,
  TextInput,
  Button,
  Pressable,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  ImageBackground,
} from 'react-native';
import {getStyles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';

import {IUserProfile} from './types';
import Images from '../../../../../assets';
import {useDispatch, useSelector} from 'react-redux';
import CustomHeader from '../../../../../component/header';
import {logout} from '../../../../onboarding/slice/index.slice';
import showAlert from '../../../../../component/alert';
import {AppDispatch} from '../../../../../redux-store';
import {logoutUser} from '../../../../onboarding/slice/auth.thunk';
import CaptureImg from '../../../enrollment-module/component/capture-img';
import {picImage} from '../../../../../services/midea';
import {profileData, profileImageUpload} from '../../slice/user-profile.thunk';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const UserProfile: React.FC<IUserProfile> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  const userSchemas = useSelector((state: any) => state.AuthSlice.userSchemas);
  const [userData, setUserData] = useState<any>({});

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getUserDetail();
    });
    return unsubscribe;
  }, []);

  const menuClick = (value: string) => {
    value == 'privacy' && navigation.navigate('PrivacyPolicy');
    value == 'tearm' && navigation.navigate('TearmOfCondition');
    value == 'profile' && navigation.navigate('ProfilePage');
    value == 'faq' && navigation.navigate('Faq');
    value == 'reward' && navigation.navigate('TrackOrder');
    value == 'schema' && navigation.navigate('SchemaSelector');
  };

  const logout = () => {
    showAlert({
      title: 'Logout',
      message: 'Are you sure you want to logout ?',
      cancelBtnText: 'No',
      actionBtnText: 'Yes',
      onAction: async () => {
        await dispatch(logoutUser());
      },
    });
  };

  const getUserDetail = async () => {
    const res: any = await dispatch(profileData());
    setUserData(res.payload.data);
    console.log('profile api', res.payload.data);
  };

  const CaptureImg = async () => {
    const result: any = await picImage();
    if (result && !result.didCancel) {
      let payload = {
        user_id: userDetail?.user_id,
        profile_image: result,
      };
      const res = await dispatch(profileImageUpload(payload));
      console.log(res.payload.data);
      getUserDetail();
    }
  };

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Dashboard');
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <CustomHeader title="Profile" isWhite={true} onBack={goBack} />
      <ScrollView>
        <View style={styles.img_wrapper}>
          <TouchableOpacity style={styles.userImgWrapper} onPress={CaptureImg}>
            {userData && userData?.profile_image ? (
              <Image
                source={{uri: userData?.profile_image}}
                style={styles.user_img}
              />
            ) : (
              <Images.Svg.UserImage
                style={styles.user_img}
                height={80}
                width={80}
              />
            )}
            <Images.Svg.editIcon style={styles.editIcon} />
          </TouchableOpacity>
          <Text style={styles.name}>{userDetail?.display_name}</Text>
          <Text style={styles.mobile_no}>+91 {userDetail?.mobile}</Text>
        </View>
        {userDetail && userDetail.user_role_id == 11 && (
          <Pressable
            style={styles.menu_wrapper}
            onPress={() => menuClick('profile')}>
            <Text style={styles.menu_text}>Profile Page</Text>
            <Images.Svg.RightAero style={styles.right_aero} />
          </Pressable>
        )}
        {userDetail &&
          (userDetail.user_role_id == 11 || userDetail.user_role_id == 10) && (
            <Pressable
              style={styles.menu_wrapper}
              onPress={() => menuClick('reward')}>
              <Text style={styles.menu_text}>Rewards History</Text>
              <Images.Svg.RightAero style={styles.right_aero} />
            </Pressable>
          )}
        {userDetail &&
          userDetail.user_role_id == 10 &&
          userSchemas &&
          userSchemas.length > 1 && (
            <Pressable
              style={styles.menu_wrapper}
              onPress={() => menuClick('schema')}>
              <Text style={styles.menu_text}>Change Role</Text>
              <Images.Svg.RightAero style={styles.right_aero} />
            </Pressable>
          )}
        <Pressable
          style={styles.menu_wrapper}
          onPress={() => menuClick('tearm')}>
          <Text style={styles.menu_text}>Terms & Conditions</Text>
          <Images.Svg.RightAero style={styles.right_aero} />
        </Pressable>
        <Pressable
          style={styles.menu_wrapper}
          onPress={() => menuClick('privacy')}>
          <Text style={styles.menu_text}>Privacy Policy</Text>
          <Images.Svg.RightAero style={styles.right_aero} />
        </Pressable>
        <Pressable style={styles.menu_wrapper} onPress={() => menuClick('faq')}>
          <Text style={styles.menu_text}>FAQ</Text>
          <Images.Svg.RightAero style={styles.right_aero} />
        </Pressable>
        <Pressable style={styles.menu_wrapper} onPress={logout}>
          <Text style={styles.menu_text}>Logout</Text>
          <Images.Svg.RightAero style={styles.right_aero} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UserProfile;
