import {FlatList, ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {getStyles} from './styles';
import Text from '../../../../../component/text';
import {useEffect, useState} from 'react';
import {INotification} from './types';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {notification} from '../../slice/user-profile.thunk';
import NoData from '../../../../../component/no-data';
import {useAppTheme} from '../../../../../constants/theme';

const Notification: React.FC<INotification> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [notifications, setNotification] = useState<any>();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      navigationDatail();
    });
    return unsubscribe;
  }, [navigation]);

  const navigationDatail = async () => {
    const res = await dispatch(notification());
    console.log('notifications:::: ', res.payload.data);
    setNotification(res.payload.data.Notifications);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Notification" isWhite={false} />
      <View style={styles.pageView}>
        <FlatList
          data={notifications}
          contentContainerStyle={{marginBottom: 50}}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.noDataContainer}>
              <NoData />
            </View>
          }
          renderItem={({item, index}) => {
            return (
              <View style={styles.notification} key={index}>
                <Text style={styles.heading}>Announcement</Text>
                <Text style={styles.body}>{item?.notification}</Text>
                <Text style={styles.date}>-{item?.created_date}</Text>
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Notification;
