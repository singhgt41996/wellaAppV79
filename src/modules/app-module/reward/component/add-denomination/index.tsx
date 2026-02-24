import React, {useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  Modal,
  Pressable,
  Alert,
  TextInput,
  FlatList,
} from 'react-native';
import {ModalProps} from './types';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import CustomSelectBox from '../../../../../component/dropdown';
import CustomButton from '../../../../../component/button';
import showAlert from '../../../../../component/alert';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {addtoCart} from '../../slice/reward.thunk';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const AddDenomination: React.FC<ModalProps> = ({
  modalVisible,
  onCloseModal,
  modalProps,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [modaldata, setModalData] = useState<any>([]);
  const [points, setPoints] = useState<any>(0);
  const dispatch = useDispatch<AppDispatch>();
  const selectQty = [
    {id: 1, qty: 1},
    {id: 2, qty: 2},
    {id: 3, qty: 3},
    {id: 4, qty: 4},
    {id: 5, qty: 5},
    {id: 6, qty: 6},
    {id: 7, qty: 7},
    {id: 8, qty: 8},
    {id: 9, qty: 9},
    {id: 10, qty: 10},
  ];
  const [selectDinomination, setSelectedDenomination] = useState<any>({
    denomination_id: 0,
    denomination: 0,
  });
  const [qty, setQty] = useState<any>({
    qty: 0,
  });

  useEffect(() => {
    console.log('modal', modalProps);
    setModalData(modalProps?.Denomination);
    console.log('modal:::', modaldata);
  }, []);

  useEffect(() => {
    calculateTotalPoints();
  }, [selectDinomination, qty]);

  const closeModel = (value: string) => {
    onCloseModal(value);
  };

  const onChangeSelect = async (value: any, type: string) => {
    if (type == 'qty') {
      setQty(value);
      if (modalProps?.selected_item != 'egv') {
        setSelectedDenomination(modaldata[0]);
      }
    } else {
      setSelectedDenomination(value);
    }
  };

  const calculateTotalPoints = () => {
    setPoints(0);
    if (selectDinomination && qty) {
      console.log(selectDinomination, qty);
      const quantity = qty?.qty || 0;
      const totalPoints = quantity * selectDinomination.points;
      setPoints(totalPoints);
      // setSelectedDenomination((res: any) => ({
      //     ...res,
      //     qty: qty?.qty
      // }))
    }
  };

  const submitDinomination = async () => {
    if (qty?.qty == 0) {
      displayAlert('please select quantity');
      return;
    }
    if (selectDinomination?.denomination_id == 0) {
      displayAlert('please select dinomination');
      return;
    }
    let payload = {
      product_id: modalProps.product_id,
      uid: modalProps.user_id,
      program_id: 1,
      cartdetails: [
        {
          denomination_id: selectDinomination?.denomination_id,
          denomination: selectDinomination?.denomination,
          points: selectDinomination?.points,
          qty: qty?.qty,
        },
      ],
    };
    console.log('payload:::', payload);
    try {
      const res: any = await dispatch(addtoCart(payload));
      console.log('addtoCart response:::', res);

      // Check if the action was rejected (error occurred)
      if (res.type.endsWith('/rejected')) {
        console.error('❌ addtoCart failed:', res.error);
        // Don't close modal on error so user can try again
        return;
      }

      console.log(res.payload.data);
      closeModel('success');
    } catch (error) {
      console.error('❌ Error in submitDinomination:', error);
      // Don't close modal on error
    }
  };

  const displayAlert = (message: any) => {
    showAlert({
      title: 'Reward',
      message: message,
      cancelBtnText: 'OK',
    });
  };

  return (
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
            <Pressable
              style={styles.closeBtn}
              onPress={() => closeModel('close')}>
              <Images.Svg.CloseCircle />
            </Pressable>
          </View>
          <View style={styles.headingWrapper}>
            <Text style={styles.heading}>Select Quantity</Text>
          </View>

          <View style={styles.detailWrapper}>
            {modalProps?.selected_item == 'egv' && (
              <Text style={styles.lables}>Denomination</Text>
            )}
            <Text style={styles.lables}>Points</Text>
            <Text style={styles.lables}>Quantity</Text>
          </View>
          <View style={styles.detailWrapper}>
            {/* <View style={styles.qtyWrapper}>
                            <Text style={styles.qtyText}> Qty </Text>
                        </View> */}
            {modalProps?.selected_item == 'egv' && (
              <View style={styles.dataWrapper}>
                <CustomSelectBox
                  options={modaldata}
                  selectedValue={selectDinomination}
                  onSelect={e => onChangeSelect(e, 'dinomination')}
                  placeHolder={'0'}
                  height={40}
                  labelKey="denomination"
                  valueKey="denomination_id"
                />
              </View>
            )}
            <View style={styles.dataWrapper}>
              <Text style={styles.displayText}>
                {' '}
                {selectDinomination?.points ? selectDinomination?.points : 0}
              </Text>
            </View>
            <View style={styles.dataWrapper}>
              <CustomSelectBox
                options={selectQty}
                selectedValue={qty}
                onSelect={e => onChangeSelect(e, 'qty')}
                placeHolder={'0'}
                height={40}
                labelKey="qty"
                valueKey="qty"
              />
            </View>

            {/* <View style={styles.dataWrapper}>
                                    <Text style={styles.displayText}> ₹ {item?.denomination} </Text>
                                </View> */}
          </View>

          <View style={styles.totalPoints}>
            <Text style={styles.pointLabel}>Total Points</Text>
            <Text style={styles.pointValue}>{points ? points : 0}</Text>
          </View>
          <View style={styles.buttonWrapper}>
            <CustomButton
              title="Cancel"
              onPress={() => closeModel('close')}
              buttonStyle={styles.cancelBtn}
              textStyle={styles.cancelBtnText}
            />
            <CustomButton
              title="Submit"
              onPress={submitDinomination}
              buttonStyle={styles.submitBtn}
              textStyle={styles.submitButtonText}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AddDenomination;
