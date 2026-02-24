// Import Reactotron first before any other imports
import './reactotron.config';

import React, {useEffect, useState} from 'react';
import {Alert, Platform, StatusBar, StyleSheet, View} from 'react-native';
import InitialNavigation from './navigation';
import {Provider, useDispatch, useSelector} from 'react-redux';
import store, {AppDispatch, persistor} from './redux-store';
import CustomLoader from './component/loader';
import SplashScreen from 'react-native-splash-screen';
import {PersistGate} from 'redux-persist/integration/react';
import NotificationHelper from './services/fcm-token';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {getAppInfo} from './services/update';
import UpdateModal from './component/update-modal';
import {navigate} from './navigation/navigation.config';
import {getScreenFromPath} from './navigation/navigation.utlis';
import {useNotificationHandler} from './services/fcm-token/useNotificationHandler';

const MainLoader = () => {
  const isLoading = useSelector((state: any) => state.LoaderSlice.value);

  if (isLoading) {
    return (
      <View style={styles.loader_component}>
        <CustomLoader />
      </View>
    );
  }
  return null;
};

const CheckUpdate = () => {
  const isUpdate = useSelector((state: any) => state.AppUpdate.value);

  console.log('isUpdate:::::', isUpdate);
  if (isUpdate?.is_app_block) {
    return (
      <View style={styles.loader_component}>
        <UpdateModal modalVisible={true} modalProps={isUpdate} />
      </View>
    );
  }
  return null;
};

const App: React.FC = () => {
  useNotificationHandler();

  useEffect(() => {
    const init = async () => {
      try {
        // Import Firebase dynamically to ensure native module is ready
        const firebase = (await import('@react-native-firebase/app')).default;
        const messaging = (await import('@react-native-firebase/messaging'))
          .default;

        // Check if Firebase is initialized
        if (!firebase.apps.length) {
          await firebase.initializeApp();
        }

        // Register Firebase background message handler
        messaging().setBackgroundMessageHandler(async remoteMessage => {
          console.log('Message handled in the background!', remoteMessage);
        });

        await getAppInfo();
      } catch (error) {
        console.error('Firebase initialization error:', error);
      } finally {
        // Always hide splash screen after 2 seconds, even if Firebase fails
        setTimeout(() => {
          SplashScreen.hide();
        }, 2000);
      }
    };
    init();
  }, []);

  return (
    <View style={styles.container}>
      <Provider store={store}>
        <SafeAreaProvider>
          <PersistGate persistor={persistor}>
            <NotificationHelper />
            <InitialNavigation />
            <MainLoader />
            <CheckUpdate />
          </PersistGate>
        </SafeAreaProvider>
      </Provider>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loader_component: {
    ...StyleSheet.absoluteFillObject,
  },
});
