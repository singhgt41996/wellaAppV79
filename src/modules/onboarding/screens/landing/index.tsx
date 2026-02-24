import {Image, ScrollView, StatusBar, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import styles from './styles';
import {ILanding} from './types';
import Images from '../../../../assets';
import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import CustomButton from '../../../../component/button';
import LottieView from 'lottie-react-native';
import animation from '../../../../assets/images/lottie/animation.json';
import showAlert from '../../../../component/alert';
import Text from '../../../../component/text';
import NotificationHelper from '../../../../services/fcm-token';
import {useOnboardingTheme} from '../../../../constants';

const Landing: React.FC<ILanding> = props => {
  const theme = useOnboardingTheme();
  const steps = [
    {
      setp: 1,
      heading: 'WELLA PLUS',
      info: 'An initiative by Wella Company, designed to recognize, engage, and reward salon partners.',
    },
    {
      setp: 2,
      heading: 'Earn Purchase Led Points',
      info: 'Salon Owners can earn points based on a tiered percentage of the net bill value of purchased Wella products.',
    },
    {
      setp: 3,
      heading: 'Earn Scheme Led Points',
      info: 'Salon Owners can earn points at a tiered percentage through various schemes offered by Wella at different times.',
    },
    {
      setp: 4,
      heading: 'Redeem Points For Reward',
      info: 'Salon Owners can accumulate points and redeem them for exciting rewards from the apps catalogue.',
    },
  ];

  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    // handleError()
    // return
    if (steps.length - 1 > currentStep) {
      setCurrentStep(currentStep + 1);
    } else {
      Login();
    }
  };

  const Login = () => {
    props.navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar
        backgroundColor={theme.statusBarDark}
        barStyle={theme.statusBarStyleDark}
      />
      <ScrollView style={styles.pageView}>
        <View style={styles.topWrapper}>
          {currentStep == 0 ? (
            <Images.Svg.LandingLogo />
          ) : currentStep == 1 ? (
            <Images.Svg.LandingPoint />
          ) : currentStep == 2 ? (
            <Images.Svg.LandingEarn />
          ) : currentStep == 3 ? (
            <Images.Svg.LadingReward />
          ) : (
            ''
          )}
        </View>
        <View style={styles.semiCircle}>
          <Image
            source={require('../../../../assets/images/png/ovel.png')}
            style={styles.ovel}
          />
        </View>

        <View style={styles.bottomWrapper}>
          <Text style={styles.heading}>{steps[currentStep].heading}</Text>
          <Text style={styles.info_text}>{steps[currentStep].info}</Text>
          <View style={styles.dot_boll_wrapper}>
            <View
              style={
                currentStep == 0 ? styles.selected_dot_boll : styles.dot_boll
              }></View>
            <View
              style={
                currentStep == 1 ? styles.selected_dot_boll : styles.dot_boll
              }></View>
            <View
              style={
                currentStep == 2 ? styles.selected_dot_boll : styles.dot_boll
              }></View>
            <View
              style={
                currentStep == 3 ? styles.selected_dot_boll : styles.dot_boll
              }></View>
          </View>
        </View>
        <View style={styles.buttonWrapper}>
          <View style={styles.button}>
            <CustomButton
              title="Skip"
              buttonStyle={styles.skip_btn}
              textStyle={styles.skip_btn_text}
              onPress={() => Login()}
            />
          </View>
          <View style={styles.button}>
            <CustomButton
              title="Continue"
              buttonStyle={styles.continue_btn}
              textStyle={styles.continue_btn_text}
              onPress={nextStep}
            />
          </View>
        </View>
      </ScrollView>
      <NotificationHelper />
    </SafeAreaView>
  );
};

export default Landing;
