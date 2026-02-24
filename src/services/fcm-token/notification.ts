import {Platform} from 'react-native';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import store from '../../redux-store';
import {setFcm} from '../../modules/onboarding/slice/index.slice';

const requestPermission = async () => {
  const messaging = (await import('@react-native-firebase/messaging')).default;
  if (Platform.OS === 'ios') {
    const authStatus = await messaging().requestPermission();
    return (
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL
    );
  } else {
    const permission = PERMISSIONS.ANDROID.POST_NOTIFICATIONS;
    const result = await request(permission);
    return result === RESULTS.GRANTED;
  }
};

export const getFcmToken = (): Promise<boolean> => {
  return new Promise(async resolve => {
    try {
      const messaging = (await import('@react-native-firebase/messaging'))
        .default;
      const permissionGranted = await requestPermission();
      if (permissionGranted) {
        const token = await messaging().getToken();
        console.log('FCM Token:', token);
        store.dispatch(setFcm(token));
        resolve(true); // Permissions granted and token retrieved
      } else {
        console.log('Notification permissions not granted');
        resolve(false); // Permissions not granted
      }
    } catch (error) {
      console.log('Notfication Helper FCM Token', error);
      console.error('Error getting FCM token:', error);
      resolve(false); // Error occurred, resolve as false
    }
  });
};
