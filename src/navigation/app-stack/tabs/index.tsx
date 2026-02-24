import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Dashboard from '../../../modules/app-module/dashboard/screens';
import Images from '../../../assets';
import CustomerService from '../../../modules/app-module/help-desk/screens/customer-service';
// import UserProfile from "../../../modules/app-module/profile-module/screens/user-profile";
import {View, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import PointLedger from '../../../modules/app-module/point-ledger/screens';
import RewardCategory from '../../../modules/app-module/reward/screens/reward-categories';
import {useSelector} from 'react-redux';
import UserProfile from '../../../modules/app-module/profile-module/screens/user-profile';
import {getStyles} from './styles';
import Text from '../../../component/text';
import useTrackScreen from '../../../hooks/track-screen';
import {useAppTheme} from '../../../constants/theme';

const Tab = createBottomTabNavigator<ITabNavigationParams>();

const Tabs = () => {
  const userDetail = useSelector((state: any) => state.AuthSlice.user);
  // useTrackScreen();
  return (
    <Tab.Navigator
      tabBar={props => <MyTabBar {...props} />}
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {backgroundColor: 'transparent'},
      })}>
      <Tab.Screen
        name="Dashboard"
        options={{title: 'Home', tabBarIcon: () => <Images.Svg.Home />}}
        component={Dashboard}
      />
      {userDetail &&
        (userDetail.user_role_id == 11 || userDetail.user_role_id == 12) && (
          <Tab.Screen
            name="PointLedger"
            options={{
              title: 'PointLedger',
              tabBarIcon: () => <Images.Svg.Ledger />,
            }}
            component={PointLedger}
          />
        )}
      {userDetail &&
        (userDetail.user_role_id == 10 || userDetail.user_role_id == 11) && (
          <Tab.Screen
            name="RewardCategory"
            options={{title: 'Reward', tabBarIcon: () => <Images.Svg.Reward />}}
            component={RewardCategory}
          />
        )}
      <Tab.Screen
        name="CustomerService"
        options={{
          title: 'Help Desk',
          tabBarIcon: () => <Images.Svg.CustomerService />,
        }}
        component={CustomerService}
      />
      {userDetail && userDetail.user_role_id == 10 && (
        <Tab.Screen
          name="UserProfile"
          options={{
            title: 'Profile',
            tabBarIcon: () => <Images.Svg.UserProfile />,
          }}
          component={UserProfile}
        />
      )}
    </Tab.Navigator>
  );
};

export default Tabs;

function MyTabBar({state, descriptors, navigation}: any) {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      {state.routes.map((route: any, index: any) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={`${route.key}-tabkey`} // Add unique key prop here
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
              width: 72,
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {options.tabBarIcon()}
            <Text style={styles.tabText}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </SafeAreaView>
  );
}
