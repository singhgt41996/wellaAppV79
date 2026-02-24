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
  onCloseModal,
  modalProps,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);

  const closeModel = () => {
    let data = 'success';
    onCloseModal(data);
    // if (value) onCloseModal(value)
    // else onCloseModal('close')
  };
  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModel}>
        <Pressable style={styles.modalAlign} onPress={closeModel}>
          <Pressable
            style={styles.modalContiner}
            onPress={e => e.stopPropagation()}>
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
                <Text style={styles.heading}>Enrolled!</Text>
                <Text style={styles.info_text}>
                  Salon registered successfully!
                </Text>
                <Text style={styles.info_text}>{modalProps?.mesage}</Text>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

export default SuccessModal;
