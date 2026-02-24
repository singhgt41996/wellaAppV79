import {useEffect} from 'react';
import {navigate} from '../../navigation/navigation.config';
import {getScreenFromPath} from '../../navigation/navigation.utlis';
import store from '../../redux-store';

export const useNotificationHandler = () => {
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const setupNotificationHandlers = async () => {
      const messaging = (await import('@react-native-firebase/messaging'))
        .default;
      const token = store.getState()?.AuthSlice?.token;

      // When app is opened from background by tapping a notification
      unsubscribe = messaging().onNotificationOpenedApp(remoteMessage => {
        console.log(
          'Background start ::: When app is opened form the background in useNotfications Hanlder File :::::::',
          remoteMessage,
        );
        const rawPath = remoteMessage?.data?.path;
        const path = typeof rawPath === 'string' ? rawPath : undefined;
        const screen = getScreenFromPath(path);

        if (screen && token) {
          navigate(screen.screen, screen.params);
        } else {
          navigate('Login');
        }
      });

      // When app is opened from killed (cold) state via notification
      messaging()
        .getInitialNotification()
        .then(remoteMessage => {
          console.log(
            'Cold start ::: When app is opened form cold start in useNotfications Hanlder File ::::::',
            remoteMessage,
          );
          const rawPath = remoteMessage?.data?.path;
          const path = typeof rawPath === 'string' ? rawPath : undefined;
          const screen = getScreenFromPath(path);

          if (screen && token) {
            // Delay helps if navigation isn't ready instantly
            setTimeout(() => navigate(screen.screen, screen.params), 1000);
          } else {
            navigate('Login');
          }
        });
    };

    setupNotificationHandlers();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);
};
