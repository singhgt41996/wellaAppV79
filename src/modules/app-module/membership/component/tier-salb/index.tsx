import React, {useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  Modal,
  Pressable,
  Alert,
  TextInput,
  Image,
  FlatList,
} from 'react-native';
import {ModalProps} from './types';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {membershipData} from '../../slice/member.thunk';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const TierSlab: React.FC<ModalProps> = ({modalVisible, onCloseModal}) => {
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

  const closeModel = (value?: any) => {
    let data = value ? value : 'close';
    onCloseModal(data);
  };
  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          modalVisible = !modalVisible;
        }}>
        <View style={styles.modalAlign}>
          <View style={styles.modalView}>
            <View style={styles.closeButtonWrapper}>
              <Pressable style={styles.closeBtn} onPress={() => closeModel()}>
                <Images.Svg.CloseCircle />
              </Pressable>
            </View>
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
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default TierSlab;
