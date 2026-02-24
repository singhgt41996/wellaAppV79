import React, {useEffect, useState} from 'react';
import {Button, FlatList, Image, ScrollView, View} from 'react-native';
import CustomHeader from '../../../../../component/header';
import {getStyles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import Images from '../../../../../assets';
import {ISeMembership} from './types';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {membershipData} from '../../slice/member.thunk';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const SeMembership: React.FC<ISeMembership> = () => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const [tierData, setTierData] = useState<any>([]);

  useEffect(() => {
    getTier();
  }, []);
  const getTier = async () => {
    const res: any = await dispatch(membershipData());
    setTierData(res.payload.data);
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Membership Benefit" isWhite={false} />
      <ScrollView style={styles.pageStyle}>
        <View style={styles.tierWrapper}>
          <FlatList
            data={tierData}
            renderItem={({item}) => (
              <View style={styles.tier}>
                <View style={styles.tierNameWrapper}>
                  <View style={styles.tierImgWrapper}>
                    <Image
                      source={{uri: item.tier_icon}}
                      style={styles.tierImg}
                    />
                  </View>
                  <View style={styles.tierName}>
                    <Text style={styles.tierNameText}>{item?.tier}</Text>
                  </View>
                </View>
                <View style={styles.tierInfo}>
                  <Text style={styles.tierSlab}>Tier Slab:</Text>
                  <Text style={styles.price}>
                    Rs. {item?.slab_start}{' '}
                    {item?.slab_end.toLowerCase() == 'and above'
                      ? ''
                      : `to Rs.`}{' '}
                    {item?.slab_end}
                  </Text>
                  <Text style={styles.tierDiscription}>
                    {item?.description}
                  </Text>
                </View>
              </View>
            )}
          />
        </View>
        <View style={styles.infoWrapper}>
          <Images.Svg.InfoIcon />
          <Text style={styles.infoText}>
            Salons' base tier at the start of the Fiscal year will be decided
            based on previous Fiscal years' purchase value
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SeMembership;
