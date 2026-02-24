import React, {useState, useEffect} from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import CustomNotification from '../../component/notification'; // Ensure correct path
import {getFcmToken} from './notification'; // Ensure correct path

const NotificationHelper: React.FC = () => {
  const [notification, setNotification] = useState(null);
  const [notificationVisible, setNotificationVisible] = useState(false);

  useEffect(() => {
    getNotificationPermission();
  }, []);

  const getNotificationPermission = async () => {
    const messaging = (await import('@react-native-firebase/messaging'))
      .default;
    getFcmToken()
      .then(res => {
        if (res == true) {
          const unsubscribe = messaging().onMessage(
            async (remoteMessage: any) => {
              console.log(
                'Foreground message received::::::: In Main File',
                remoteMessage,
              );
              setNotification({
                ...remoteMessage.notification,
                image:
                  remoteMessage.notification?.image ||
                  remoteMessage.data?.image,
              });
              setNotificationVisible(true);
            },
          );

          return unsubscribe;
        }
      })
      .catch(err => {});
  };

  const handleHideNotification = () => {
    setNotificationVisible(false);
    setNotification(null);
  };

  return (
    // <SafeAreaView style={styles.container}>
    <CustomNotification
      message={notification}
      visible={notificationVisible}
      onHide={handleHideNotification}
    />
    // </SafeAreaView>
  );
};

export default NotificationHelper;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
});
