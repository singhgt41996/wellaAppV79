import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { routes } from "../constants";
import { NavigationContainer } from "@react-navigation/native";
import AppStack from "./app-stack";
import AuthStack from "./auth-stack";
import { useSelector } from "react-redux";
import { navigationRef } from "./navigation.config";
import Toast from "react-native-toast-message";
import useTrackScreen from "../hooks/track-screen";


const Stack = createNativeStackNavigator();

const InitialNavigation = () => {
  const isUserLogin = useSelector((state: any) => state.AuthSlice.token);

  const switcher = () => {
    if (isUserLogin) {

      return <Stack.Screen name={routes.App} component={AppStack} />
    }
    return <Stack.Screen name={routes.Auth} component={AuthStack} />
  }

  const handleStateChange = (state: any) => {
    const routeName = navigationRef.current?.getCurrentRoute()?.name;
    useTrackScreen(routeName || '')
  };


  return <NavigationContainer ref={navigationRef} onStateChange={handleStateChange}>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {switcher()}
    </Stack.Navigator>
  </NavigationContainer>
}

export default InitialNavigation;