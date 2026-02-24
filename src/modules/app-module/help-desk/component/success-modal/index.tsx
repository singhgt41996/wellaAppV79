import React, {useState} from 'react';
import {
  View,
  ScrollView,
  Modal,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';
import {ModalProps} from './types';
import {getStyles} from './styles';

import Images from '../../../../../assets';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const SuccessModal: React.FC<ModalProps> = ({
  modalVisible,
  data,
  onCloseModal,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);

  const closeModel = () => {
    let data = 'success';
    onCloseModal();
    // if (value) onCloseModal(value)
    // else onCloseModal('close')
  };
  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => closeModel()}>
        <View style={styles.modalAlign}>
          <View style={styles.modalView}>
            <View style={styles.closeButtonWrapper}>
              <Pressable style={styles.closeBtn} onPress={closeModel}>
                <Images.Svg.CloseCircle />
              </Pressable>
            </View>
            <View style={styles.headingWrapper}>
              <View style={styles.img_wrapper}>
                <Images.Svg.SuccessWhite />
              </View>
              <Text style={styles.heading}>Success!</Text>
              <Text style={styles.info_text}>Ticket ID: {data?.ticket_id}</Text>
              <Text style={styles.info_text}>{data?.message}</Text>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SuccessModal;
