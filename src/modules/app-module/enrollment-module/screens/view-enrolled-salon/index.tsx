import React, {useEffect, useRef, useState} from 'react';
import {View, ScrollView, StyleSheet, StatusBar, Keyboard} from 'react-native';
import CustomInput from '../../../../../component/input';
import CustomButton from '../../../../../component/button';
import {getStyles} from './styles';
import CustomHeader from '../../../../../component/header';
import CustomSelectBoxWithLabel from '../../../../../component/dropdown-with-label';
import TimePickerView from '../../../../../component/date';
import dayjs from 'dayjs';
import PanCardModal from '../../component/pan-card-modal';
import EmailModal from '../../component/email-modal';
import SuccessModal from '../../component/success-modal';
import CaptureImg from '../../component/capture-img';
import {picImage} from '../../../../../services/midea';
import DateInput from '../../../../../component/date-time';
import DateInputWithPicker from '../../../../../component/date-time';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {
  cityList,
  dynamicFields,
  enrollSalon,
  panValidate,
  sendEntollmentOtp,
} from '../../slice/enrollment.thunk';
import showAlert from '../../../../../component/alert';
import ApiService from '../../../../../services/axios/api.service';
import MobileModel from '../../component/mobile-number';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import moment from 'moment';
import Text from '../../../../../component/text';
import {IViewEnrolledSalon} from './types';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useAppTheme} from '../../../../../constants/theme';

const ViewEnrolledSalon: React.FC<IViewEnrolledSalon> = ({
  navigation,
  route,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [picture, setPicture] = useState('');
  const [routerData, setRouterData] = useState(route.params);
  const [listRoleField, setListRoleField] = useState<any>([]);

  const [isVerified, setVerified] = useState<any>({
    IDN: true,
    PHNO: true,
    EML: true,
    MMN: true,
    MEI: true,
  });
  const [city, setCity] = useState([]);

  const [formData, setFormData] = useState<any>({
    PHNO:
      routerData.user_role_id == 12
        ? routerData.parent_mobile
        : routerData.mobilenumber,
    RN:
      routerData.user_role_id == 12
        ? routerData.parent_name
        : routerData.username,
    ONM: routerData.outlet_name,
    OC: routerData.outlet_code,
    DOB: routerData.dob,
    PN: routerData.pincode,
    EML:
      routerData.user_role_id == 12
        ? routerData.parent_email
        : routerData.email,
    DOA: routerData.doa,
    UI: '',
    IDN: routerData.pan_number,
    CT: {id: routerData.city_id, cityname: routerData.cityname},
    ST: {state_code: routerData.state_id, name: routerData.state_name},
    ADD: routerData.address,
    INSTA: routerData.instagram_id,
    MN: routerData.username,
    MMN: routerData.mobilenumber,
    MEI: routerData.email,
  });
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    console.log('formData::::', formData);
    console.log('routerData::::', routerData);
    if (routerData.state_id) {
      console.log('state_id:::', routerData.state_id);
      cityByState(routerData?.state_id);
    }
    listFields();
  }, []);

  const stateChaged = (value: any) => {
    setFrom({}, 'ST', value);
    console.log(formData.ST);
    const selectedCity = {id: '', cityname: ''};
    setFormData((prevFormData: any) => ({
      ...prevFormData,
      CT: selectedCity,
    }));
    cityByState(value.state_code);
  };

  const cityByState = async (value: any) => {
    console.log('state:::', value);
    const res: any = await dispatch(cityList(value));
    console.log('city::::', res.payload.data);
    setCity(res.payload.data);
  };

  const listFields = async () => {
    const res = await dispatch(dynamicFields(routerData.user_role_id));
    console.log('api data:::', res.payload.data.fields);
    setListRoleField(res.payload.data.fields);
  };

  const setFrom = (item: any, type: string, value: any) => {
    console.log('EventDatea:: ', value, type);
    setFormData((prevFormData: any) => ({
      ...prevFormData,
      [type]: type == 'IDN' ? value.toUpperCase() : value,
      // [type]: item.input_type === 2 ? value.id : value
    }));
  };
  const ClickPicture = async () => {
    const result: any = await picImage();
    if (result && !result.didCancel) {
      setFormData((prevFormData: any) => ({
        ...prevFormData,
        ['UI']: result,
      }));
    }
  };

  const isVerify = (item: any) => {
    if (
      item.field_short_name === 'IDN' ||
      item.field_short_name === 'EML' ||
      item.field_short_name === 'PHNO' ||
      item.field_short_name === 'MMN' ||
      item.field_short_name === 'MEI'
    )
      return true;
  };

  const verifyText = (item: any) => {
    if (
      item.field_short_name === 'IDN' ||
      item.field_short_name === 'EML' ||
      item.field_short_name === 'PHNO' ||
      item.field_short_name === 'MMN' ||
      item.field_short_name === 'MEI'
    )
      return 'Verify';
    else undefined;
  };

  const imageRemoved = () => {
    console.log(routerData?.profile_image);
    navigation.navigate('ViewUserImg', {...routerData});
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* <StatusBar backgroundColor="#ffffff" barStyle="dark-content" /> */}
      <CustomHeader title="" isWhite={true} />
      <ScrollView style={styles.pageStyle} keyboardShouldPersistTaps="handled">
        {/* <View>
                    <Text style={styles.heading}>Fill Salon Details</Text>
                </View> */}
        <KeyboardAwareScrollView
          contentContainerStyle={{flexGrow: 1, justifyContent: 'flex-end'}}
          keyboardShouldPersistTaps={'always'}>
          <View>
            {listRoleField?.map((item: any, index: number) => {
              if (
                item.input_type === 1 ||
                item.input_type === 8 ||
                item.input_type === 3 ||
                item.input_type === 7
              ) {
                return (
                  <CustomInput
                    key={`${item.field_short_name}-${index}`} // Ensure unique key
                    placeholder={
                      item.label_name != null
                        ? item.label_name
                        : item.field_name
                    }
                    onChangeText={e => setFrom(item, item.field_short_name, e)}
                    value={formData[item.field_short_name]} // Correctly bind value
                    keyboardType={
                      item.field_type === 'tel' ? 'numeric' : 'default'
                    }
                    is_verfy={isVerify(item)}
                    is_verified={isVerified[item.field_short_name]}
                    verify_text={verifyText(item)}
                    disable={true}
                    is_required={item?.required}
                    maxLength={item?.max}
                  />
                );
              } else if (item.input_type === 2) {
                console.log('sdfdsfdfdsfdsf', item?.field_short_name == 'CT');
                return item?.field_short_name == 'ST' ? (
                  <CustomSelectBoxWithLabel
                    key={`${item.field_short_name}-${index}`} // Ensure unique key
                    options={item.data}
                    selectedValue={formData[item.field_short_name]}
                    onSelect={e => stateChaged(e)}
                    title={item.field_name}
                    labelKey="name"
                    valueKey="state_code"
                    disable={true}
                  />
                ) : item?.field_short_name == 'CT' ? (
                  <CustomSelectBoxWithLabel
                    key={`${item.field_short_name}-${index}`} // Ensure unique key
                    options={city}
                    selectedValue={formData[item.field_short_name]}
                    onSelect={e => setFrom(item, item.field_short_name, e)}
                    title={item.field_name}
                    labelKey="cityname"
                    valueKey="id"
                    disable={true}
                  />
                ) : (
                  <CustomSelectBoxWithLabel
                    key={`${item.field_short_name}-${index}`} // Ensure unique key
                    options={city}
                    selectedValue={formData[item.field_short_name]}
                    onSelect={e => setFrom(item, item.field_short_name, e)}
                    title={item.field_name}
                    labelKey="name"
                    valueKey="id"
                    disable={true}
                  />
                );
              } else if (item.input_type === 5) {
                return (
                  <CaptureImg
                    key={`${item.field_short_name}-${index}`} // Ensure unique key
                    title="User-Image.png"
                    label={
                      item.label_name != null
                        ? item.label_name
                        : item.field_name
                    }
                    captureImg={ClickPicture}
                    removeImg={imageRemoved}
                    isImageCaptured={true}
                    isRequred={item?.required}
                    wantCross={false}
                  />
                );
              } else if (item.input_type === 6) {
                return (
                  <DateInputWithPicker
                    key={`${item.field_short_name}-${index}`}
                    label={
                      item.label_name != null
                        ? item.label_name
                        : item.field_name
                    }
                    placeholder="Select date"
                    selectedDate={
                      formData[item.field_short_name] == null
                        ? null
                        : new Date(formData[item.field_short_name])
                    }
                    onSelectDate={e => {
                      setFrom(item, item.field_short_name, e);
                    }}
                    disabled={true}
                  />
                );
              }
              return null;
            })}

            {/* <View style={styles.button_wrapper}>
                            <CustomButton
                                title="Submit"
                                textStyle={styles.customButtonText}
                                buttonStyle={styles.customButton}
                                onPress={handleSubmit}
                                disabled={formData?.UI == ''}
                            />
                        </View> */}
          </View>
        </KeyboardAwareScrollView>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ViewEnrolledSalon;
