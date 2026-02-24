import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import Login from '../../modules/onboarding/screens/login';
import {IAppStackParams} from './types';
import Tabs from './tabs';
import PrivacyPolicy from '../../modules/app-module/profile-module/screens/privacy-policy';
import TearmOfCondition from '../../modules/app-module/profile-module/screens/terms-of-conditions';
import Faq from '../../modules/app-module/profile-module/screens/faq';
import OutletList from '../../modules/app-module/enrollment-module/screens/outlet-list';
import EnrollSalon from '../../modules/app-module/enrollment-module/screens/enroll-salon';

import SchemeList from '../../modules/app-module/scheme/screens/scheme-list';
import SchemeDetail from '../../modules/app-module/scheme/screens/scheme-detail';

import PointLedger from '../../modules/app-module/point-ledger/screens';

import SeMembership from '../../modules/app-module/membership/screen/se-membership';
import SalonMembership from '../../modules/app-module/membership/screen/salon-membership';
import UserProfile from '../../modules/app-module/profile-module/screens/user-profile';
import RewardProduct from '../../modules/app-module/reward/screens/reward-product';
import RewardProductDetail from '../../modules/app-module/reward/screens/reward-product-detail';
import AddAddress from '../../modules/app-module/reward/screens/add-address';
import SelectAddress from '../../modules/app-module/reward/screens/select-address';
import RewardSuccess from '../../modules/app-module/reward/screens/reward-success';
import TrackOrder from '../../modules/app-module/reward/screens/track-order';
import TrackOrderDetail from '../../modules/app-module/reward/screens/track-order-detail';
import ProfilePage from '../../modules/app-module/profile-module/screens/profile-page';
import BrandZone from '../../modules/app-module/brand-zone/screens/brand-zone';
import BrandVideo from '../../modules/app-module/brand-zone/screens/brand-video';
import Notification from '../../modules/app-module/profile-module/screens/notification';
import CustomerChat from '../../modules/app-module/help-desk/screens/customer-chat';
import Cart from '../../modules/app-module/reward/screens/cart';
import SalonList from '../../modules/app-module/salon-performance/screens/salon-list';
import SalonDashboard from '../../modules/app-module/salon-performance/screens/salon-dashboard';
import RewardCategory from '../../modules/app-module/reward/screens/reward-categories';
import useTrackScreen from '../../hooks/track-screen';
import ViewSchemeImg from '../../modules/app-module/scheme/screens/view-scheme-img';
import ViewEnrolledSalon from '../../modules/app-module/enrollment-module/screens/view-enrolled-salon';
import ViewUserImg from '../../modules/app-module/enrollment-module/screens/view-user-img';
import SchemaSelector from '../../modules/onboarding/screens/schema-selector';
import SalonChain from '../../modules/app-module/track-your-purchase/screens/salon-chain';
import TrackSalonPurchase from '../../modules/app-module/track-your-purchase/screens/track-salon-purchase';
// import SalonList from "../../modules/app-module/salon-performance/screens/salon-list";

const Stack = createNativeStackNavigator<IAppStackParams>();

const AppStack = () => {
  // useTrackScreen();
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={'Main'} component={Tabs} />
      <Stack.Screen name={'PrivacyPolicy'} component={PrivacyPolicy} />
      <Stack.Screen name={'TearmOfCondition'} component={TearmOfCondition} />
      <Stack.Screen name={'OutletList'} component={OutletList} />
      <Stack.Screen name={'EnrollSalon'} component={EnrollSalon} />
      <Stack.Screen name={'SeMembership'} component={SeMembership} />
      <Stack.Screen name={'SchemeList'} component={SchemeList} />
      <Stack.Screen name={'SchemeDetail'} component={SchemeDetail} />
      <Stack.Screen name={'BrandZone'} component={BrandZone} />
      <Stack.Screen name={'PointLedger'} component={PointLedger} />
      <Stack.Screen name={'UserProfile'} component={UserProfile} />
      <Stack.Screen name={'SalonMembership'} component={SalonMembership} />
      <Stack.Screen name={'RewardProduct'} component={RewardProduct} />
      <Stack.Screen
        name={'RewardProductDetail'}
        component={RewardProductDetail}
      />
      <Stack.Screen name={'AddAddress'} component={AddAddress} />
      <Stack.Screen name={'SelectAddress'} component={SelectAddress} />
      <Stack.Screen name={'RewardSuccess'} component={RewardSuccess} />
      <Stack.Screen name={'TrackOrder'} component={TrackOrder} />
      <Stack.Screen name={'TrackOrderDetail'} component={TrackOrderDetail} />
      <Stack.Screen name={'ProfilePage'} component={ProfilePage} />
      <Stack.Screen name={'SchemaSelector'} component={SchemaSelector} />
      <Stack.Screen name={'Faq'} component={Faq} />
      <Stack.Screen name={'BrandVideo'} component={BrandVideo} />
      <Stack.Screen name={'Notification'} component={Notification} />
      <Stack.Screen name={'CustomerChat'} component={CustomerChat} />
      <Stack.Screen name={'Cart'} component={Cart} />
      <Stack.Screen name={'SalonList'} component={SalonList} />
      <Stack.Screen name={'SalonDashboard'} component={SalonDashboard} />
      <Stack.Screen name={'RewardCategory'} component={RewardCategory} />
      <Stack.Screen name={'ViewEnrolledSalon'} component={ViewEnrolledSalon} />
      <Stack.Screen name={'ViewUserImg'} component={ViewUserImg} />
      <Stack.Screen name={'ViewSchemeImg'} component={ViewSchemeImg} />
      <Stack.Screen name={'SalonChain'} component={SalonChain} />
      <Stack.Screen
        name={'TrackSalonPurchase'}
        component={TrackSalonPurchase}
      />

      {/* <Stack.Screen name={'Faq'} component={Faq} /> */}
    </Stack.Navigator>
  );
};

export default AppStack;
