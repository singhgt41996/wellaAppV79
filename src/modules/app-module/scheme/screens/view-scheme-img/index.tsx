import {Dimensions, Image, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {IViewSchemeImg} from './types';
import {useEffect} from 'react';
import CustomHeader from '../../../../../component/header';
import {getStyles} from './styles';
import FastImage from 'react-native-fast-image';
import {useAppTheme} from '../../../../../constants/theme';

const ViewSchemeImg: React.FC<IViewSchemeImg> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);

  const routeData = route.params;

  // useEffect(() => {
  //     const unsubscribe = navigation.addListener('focus', () => {

  //     })
  //     return unsubscribe;
  // },[navigation])
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Scheme Communication" isWhite={false} />
      <View style={styles.pageView}>
        <Image
          source={{uri: routeData?.scheme_banner}} // Replace with your image URL
          style={styles.image} // Set height dynamically
          resizeMode="stretch"
        />
      </View>
    </SafeAreaView>
  );
};

export default ViewSchemeImg;
