import {Dimensions, Image, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {IViewUserImg} from './types';
import {useEffect} from 'react';
import CustomHeader from '../../../../../component/header';
import {getStyles} from './styles';
import FastImage from 'react-native-fast-image';
import {useAppTheme} from '../../../../../constants/theme';

const ViewUserImg: React.FC<IViewUserImg> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);

  const routeData = route.params;
  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="" isWhite={true} />
      <View style={styles.pageView}>
        <Image
          source={{uri: routeData?.profile_image}} // Replace with your image URL
          style={styles.image} // Set height dynamically
          resizeMode="stretch"
        />
      </View>
    </SafeAreaView>
  );
};

export default ViewUserImg;
