import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {BackHandler, ScrollView, View} from 'react-native';
import {IRewardSuccess} from './types';
import {getStyles} from './styles';
import CustomButton from '../../../../../component/button';
import Images from '../../../../../assets';
import {CommonActions, Route} from '@react-navigation/native';
import Text from '../../../../../component/text';
import {useEffect} from 'react';
import {fonts} from '../../../../../constants';
import {useAppTheme} from '../../../../../constants/theme';

const RewardSuccess: React.FC<IRewardSuccess> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const routerData: any = route.params;

  useEffect(() => {
    const handleBackButtonPress = () => {
      // continueReward()
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackButtonPress,
    );
    return () => {
      backHandler.remove();
    };
  }, []);

  const continueReward = () => {
    // Reset navigation stack to RewardCategory
    // This removes all previous screens from the stack
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: 'RewardCategory',
            params: {
              categories_id: '',
              selected_item: 'egv',
            },
          },
        ],
      }),
    );
  };

  const TrackOrder = () => {
    navigation.dispatch(
      CommonActions.reset({index: 0, routes: [{name: 'TrackOrder'}]}),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imgWrapper}>
        <Images.Svg.RewardSuccess />
      </View>
      <View style={styles.textWrapper}>
        <Text style={styles.heading}>Congrats</Text>
        <Text style={styles.message}>{routerData?.message}</Text>
        {/* <Text style={styles.orderId}>Order ID: {routerData?.order_id}</Text> */}
      </View>
      <View
        style={{
          padding: 10,
          width: '90%',
          marginHorizontal: 'auto',
          borderWidth: 0.5,
          borderColor: '#000',
          borderRadius: 7,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <Images.Svg.infoBlack />
        <Text style={{...fonts.primaryThin_15, lineHeight: 20, marginLeft: 10}}>
          Once order is approved by RSM, the order can not be cancelled.
        </Text>
      </View>
      <View style={styles.buttonWrapper}>
        <CustomButton
          title="Continue"
          onPress={continueReward}
          buttonStyle={styles.conitnueBtn}
          textStyle={styles.conitnueBtnText}
        />
        <CustomButton
          title="Track Reward"
          onPress={TrackOrder}
          buttonStyle={styles.trackBtn}
          textStyle={styles.trackBtnText}
        />
      </View>
    </SafeAreaView>
  );
};

export default RewardSuccess;
