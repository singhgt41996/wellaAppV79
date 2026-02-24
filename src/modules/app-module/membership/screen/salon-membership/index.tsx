import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import {ISalonMembership} from './types';
import CustomHeader from '../../../../../component/header';
import {
  Animated,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Images from '../../../../../assets';
import UpdatedTierMemeber from '../../component/updated-tier-memeber';
import TierSlab from '../../component/tier-salb';
import {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {membershipData} from '../../slice/member.thunk';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const SalonMembership: React.FC<ISalonMembership> = () => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [slabModal, setSlabModel] = useState(false);
  const userDetail = useSelector((state: any) => state.AuthSlice.user);

  console.log('redux data::::', userDetail);

  const getTier = (value: number) => {
    if (value == 1) return 'Bronze';
    else if (value == 2) return 'Silver';
    else if (value == 3) return 'Gold';
    else if (value == 4) return 'Platinum';
    else return '';
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Membership Benefits" isWhite={false} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.membershipWrapper}
          onPress={() => setSlabModel(true)}>
          {/* <Images.Svg.GoldMembershipCard /> */}
          {userDetail?.tier_id == 1 ? (
            <Image source={Images.Png.BronzeCard} style={styles.cardStyle} />
          ) : userDetail?.tier_id == 2 ? (
            <Image source={Images.Png.SilverCard} style={styles.cardStyle} />
          ) : userDetail?.tier_id == 3 ? (
            <Image source={Images.Png.GoldCrad} style={styles.cardStyle} />
          ) : userDetail?.tier_id == 4 ? (
            <Image source={Images.Png.PlatinumCard} style={styles.cardStyle} />
          ) : (
            <Image source={Images.Png.BronzeCard} style={styles.cardStyle} />
          )}
          <View style={styles.userDetail}>
            <Text style={styles.name} numberOfLines={1}>
              {userDetail?.display_name}
            </Text>
            <Text style={styles.tierName}>
              {getTier(userDetail?.tier_id)} Tier
            </Text>
          </View>
          <View style={styles.infoIcon}>
            <Images.Svg.infoBlack />
          </View>
        </TouchableOpacity>
        <View style={styles.valueWrapper}>
          <Text style={styles.value}>
            ₹{' '}
            {userDetail?.current_achievement
              ? userDetail?.current_achievement
              : 0}
          </Text>
          <Text style={styles.valueText}>Your current purchase value</Text>
        </View>
        <UpdatedTierMemeber></UpdatedTierMemeber>
        <View style={styles.tierWrapper}>
          <View style={styles.tier}>
            <TouchableOpacity onPress={() => setSlabModel(true)}>
              <Image source={Images.Png.BronzeStar} style={styles.starImg} />
              <View style={styles.tierImgWrapper}>
                <Text style={styles.tierTitle}>Bronze</Text>
                {/* <Images.Svg.InfoIcon /> */}
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.tier}>
            <TouchableOpacity onPress={() => setSlabModel(true)}>
              <Image source={Images.Png.SilverStar} style={styles.starImg} />
              <View style={styles.tierImgWrapper}>
                <Text style={styles.tierTitle}>Silver</Text>
                {/* <Images.Svg.InfoIcon /> */}
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.tier}>
            <TouchableOpacity onPress={() => setSlabModel(true)}>
              <Image source={Images.Png.GoldStar} style={styles.starImg} />
              <View style={styles.tierImgWrapper}>
                <Text style={styles.tierTitle}>Gold</Text>
                {/* <Images.Svg.InfoIcon /> */}
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.tier}>
            <TouchableOpacity onPress={() => setSlabModel(true)}>
              <Image source={Images.Png.PlatinumStar} style={styles.starImg} />
              <View style={styles.tierImgWrapper}>
                <Text style={styles.tierTitle}>Platinum</Text>

                {/* <Images.Svg.InfoIcon /> */}
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.progressWrapper}>
          <View style={styles.progress}>
            <View style={styles.blankBorder}></View>
            <View
              style={
                userDetail?.cur_year_tier_id >= 1
                  ? styles.checkBox
                  : styles.unselectCheckBox
              }>
              <Images.Svg.CheckIcon />
            </View>
            <View
              style={
                userDetail?.cur_year_tier_id >= 1
                  ? styles.rightBorder
                  : styles.unselectRightBorder
              }></View>
          </View>
          <View style={styles.progress}>
            <View
              style={
                userDetail?.cur_year_tier_id >= 2
                  ? styles.leftBorder
                  : styles.unselectLeftBorder
              }></View>
            <View
              style={
                userDetail?.cur_year_tier_id >= 2
                  ? styles.checkBox
                  : styles.unselectCheckBox
              }>
              <Images.Svg.CheckIcon />
            </View>
            <View
              style={
                userDetail?.cur_year_tier_id >= 2
                  ? styles.rightBorder
                  : styles.unselectRightBorder
              }></View>
          </View>
          <View style={styles.progress}>
            <View
              style={
                userDetail?.cur_year_tier_id >= 3
                  ? styles.leftBorder
                  : styles.unselectLeftBorder
              }></View>
            <View
              style={
                userDetail?.cur_year_tier_id >= 3
                  ? styles.checkBox
                  : styles.unselectCheckBox
              }>
              <Images.Svg.CheckIcon />
            </View>
            <View
              style={
                userDetail?.cur_year_tier_id >= 3
                  ? styles.rightBorder
                  : styles.unselectRightBorder
              }></View>
          </View>
          <View style={styles.progress}>
            <View
              style={
                userDetail?.cur_year_tier_id >= 4
                  ? styles.leftBorder
                  : styles.unselectLeftBorder
              }></View>
            <View
              style={
                userDetail?.cur_year_tier_id >= 4
                  ? styles.checkBox
                  : styles.unselectCheckBox
              }>
              <Images.Svg.CheckIcon />
            </View>
            <View style={styles.blankBorder}></View>
          </View>
        </View>
        <View style={styles.infoWrapper}>
          <Text style={styles.infoText}>
            Your base tier at the start of the fiscal year will be decided based
            on previous fiscal year's purchase value
          </Text>
        </View>
      </ScrollView>
      <TierSlab
        modalVisible={slabModal}
        onCloseModal={() => setSlabModel(false)}
      />
    </SafeAreaView>
  );
};

export default SalonMembership;
