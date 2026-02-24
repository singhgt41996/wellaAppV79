import React, {useState, useEffect} from 'react';
import {View, Animated, Image, Pressable} from 'react-native';
import {notificationProps} from './types';
import {styles} from './styles';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Images from '../../assets';
import Text from '../text';
import {navigate} from '../../navigation/navigation.config';
import {getScreenFromPath} from '../../navigation/navigation.utlis';
import store from '../../redux-store';

const CustomNotification: React.FC<notificationProps> = ({
  message,
  visible,
  onHide,
}) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const {top} = useSafeAreaInsets();

  useEffect(() => {
    if (visible) {
      console.log('notfication component', message);
      // Fade in
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

      // Automatically hide after 4 seconds
      const timer = setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => onHide()); // Callback to hide the notification
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [visible, fadeAnim, onHide]);

  if (!message) {
    return null;
  }

  const handlePress = () => {
    const token = store.getState().AuthSlice.token;
    const path = message?.path;
    const screen = getScreenFromPath(path);

    if (screen && token) {
      navigate(screen.screen, screen.params);
    } else {
      navigate('Login');
    }

    onHide();
  };

  return (
    <Pressable onPress={handlePress}>
      <Animated.View
        style={[styles.notification, {top: top, opacity: fadeAnim}]}>
        <View style={styles.logoWrapper}>
          <Images.Svg.WellaDashboardLogo width={40} height={40} />
        </View>
        <View style={styles.infoWrapper}>
          <Text style={styles.heading}>{message?.title}</Text>
          <Text style={styles.text}>{message?.body}</Text>
        </View>
        {message?.image && (
          <Image
            source={{uri: message.image}}
            style={{
              width: '100%',
              height: 150,
              resizeMode: 'cover',
              borderRadius: 8,
              marginTop: 10,
            }}
          />
        )}
      </Animated.View>
    </Pressable>
  );
};

export default CustomNotification;
