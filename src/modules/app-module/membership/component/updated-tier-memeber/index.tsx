import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import {Image, View} from 'react-native';
import Images from '../../../../../assets';
import {useSelector} from 'react-redux';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const UpdatedTierMemeber: React.FC = () => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const userDetail = useSelector((state: any) => state.AuthSlice.user);

  const getTier = (value: number) => {
    if (value == 1) return ' Bronze';
    else if (value == 2) return ' Silver';
    else if (value == 3) return ' Gold';
    else if (value == 4) return ' Platinum';
    else return '';
  };
  return (
    <View style={styles.gold_membership_tile}>
      <View style={styles.membership_img_wrapper}>
        {userDetail?.tier_id == 1 ? (
          <Image source={Images.Png.BronzeStar} style={styles.img} />
        ) : userDetail?.tier_id == 2 ? (
          <Image source={Images.Png.SilverStar} style={styles.img} />
        ) : userDetail?.tier_id == 3 ? (
          <Image source={Images.Png.GoldStar} style={styles.img} />
        ) : (
          <Image source={Images.Png.PlatinumStar} style={styles.img} />
        )}
        {/* <Images.Svg.GoldStar /> */}
      </View>
      <View style={styles.membership_text_wrapper}>
        <Text style={styles.membership_text}>
          {userDetail?.tier_content != 0 && (
            <Text style={styles.membership_text}>Purchase</Text>
          )}
          {userDetail?.tier_content != 0 && (
            <Text style={styles.membership_amount}>
              {` INR. ${userDetail?.tier_content} `}
            </Text>
          )}
          <Text style={styles.membership_text}>
            {userDetail?.tier_data}
            {/* more in this Fiscal Year and qualify to become a
                        {getTier(userDetail?.upgrade_tier_id)} tier member in the next Fiscal Year */}
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default UpdatedTierMemeber;
