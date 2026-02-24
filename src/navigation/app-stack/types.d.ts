import {screens} from '../../constants';
import {NavigatorScreenParams} from '@react-navigation/native';

interface ITabNavigationParams extends Record<string, any> {
  Dashboard: undefined;
  Ledger: undefined;
  Reward: undefined;
  CustomerService: undefined;
  RewardCategory: undefined;
  UserProfile: undefined;
  PointLedger: undefined;
}

interface IAppStackParams extends Record<string, any> {
  Main: NavigatorScreenParams<ITabNavigationParams> | undefined;
  Dashboard: undefined;
  CustomerService: undefined;
  UserProfile: undefined;
  PrivacyPolicy: undefined;
  TearmOfCondition: undefined;
  Faq: undefined;
  OutletList: undefined;
  EnrollSalon: undefined;
  SeMembership: undefined;
  SchemeList: undefined;
  SchemeDetail: undefined;
  BrandZone: undefined;
  PointLedger: undefined;
  SalonMembership: undefined;
  RewardCategory: undefined;
  RewardProduct: undefined;
  RewardProductDetail: undefined;
  AddAddress: undefined;
  SelectAddress: undefined;
  RewardSuccess: undefined;
  TrackOrder: undefined;
  TrackOrderDetail: undefined;
  ProfilePage: undefined;
  SchemaSelector: undefined;
  BrandVideo: undefined;
  Notification: undefined;
  CustomerChat: undefined;
  Cart: undefined;
  SalonList: undefined;
  SalonDashboard: undefined;
  ViewSchemeImg: undefined;
  ViewEnrolledSalon: undefined;
  ViewUserImg: undefined;
  SalonChain: undefined;
  TrackSalonPurchase: undefined;
}
