import React, {useEffect, useRef, useState} from 'react';
import {View, ScrollView, StyleSheet, StatusBar, Keyboard} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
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
import {IEnrollSalon} from './types';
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
import {useAppTheme} from '../../../../../constants/theme';

const EnrollSalon: React.FC<IEnrollSalon> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [isPan, setPan] = useState(false);
  const [isEmail, setEmail] = useState(false);
  const [isMobile, setMobile] = useState(false);
  const [isSuccess, setSuccess] = useState(false);
  const [picture, setPicture] = useState('');
  const [routerData, setRouterData] = useState(route.params);
  console.log('router:::', routerData);
  const [modalProps, setModalProps] = useState<any>({});
  const [listRoleField, setListRoleField] = useState<any>([]);
  const [firsttimeLoad, setFirsttimeLoad] = useState<boolean>(true);

  const [isVerified, setVerified] = useState<any>({
    IDN: false,
    PHNO: false,
    EML: false,
    MMN: false, // Manager Mobile
    MEI: false, // Manager Email
  });
  const [city, setCity] = useState([]);

  const [formData, setFormData] = useState<any>({
    // Parent role fields - use owner's data
    // Child role fields - use parent's data
    PHNO:
      routerData.user_role_id === 12
        ? routerData.parent_mobile
        : routerData.mobilenumber,
    RN:
      routerData.user_role_id === 12
        ? routerData.parent_name
        : routerData.username,
    EML:
      routerData.user_role_id === 12
        ? routerData.parent_email
        : routerData.email,
    // Common fields
    ONM: routerData.outlet_name,
    OC: routerData.outlet_code,
    DOB: routerData.dob,
    PN: routerData.pincode,
    DOA: routerData.doa,
    UI: '',
    IDN: routerData.pan_number,
    CT: {id: routerData.city_id, cityname: routerData.cityname},
    ST: {state_code: routerData.state_id, name: routerData.state_name},
    ADD: routerData.address,
    INSTA: routerData.instagram_id || '',
    // Child role manager fields
    MN: routerData.username || '',
    MMN: routerData.mobilenumber || '',
    MEI: routerData.email || '',
  });
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    console.log('formData::::', formData);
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
    const userRoleId = routerData.user_role_id;
    console.log('🔍 Fetching fields for role_id:', userRoleId);

    const res = await dispatch(dynamicFields(userRoleId));
    const fields = res.payload.data.fields;

    console.log('✅ Fields loaded:', fields.length, 'for role:', userRoleId);
    setListRoleField(fields);
  };

  const isDate18DaysOrMorePast = (dateString: any) => {
    const birthdate = new Date(dateString);
    const today = new Date();
    let age = today.getFullYear() - birthdate.getFullYear();
    const monthDifference = today.getMonth() - birthdate.getMonth();
    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthdate.getDate())
    ) {
      age--;
    }
    return age >= 18;
  };

  const isValidPincode = (pincode: any) => {
    const pincodeRegex = /^\d{6}$/;
    return pincodeRegex.test(pincode);
  };

  const handleSubmit = async () => {
    Keyboard.dismiss();
    const isValid = listRoleField.every((e: any) => {
      if (
        e.required &&
        (formData[e.field_short_name] == '' ||
          formData[e.field_short_name] == null)
      ) {
        displayAlert(
          `${e.label_name ? e.label_name : e.field_name} is required`,
        );
        return false;
      } else if (
        e.required &&
        e.field_short_name == 'ST' &&
        !formData?.ST?.state_code
      ) {
        displayAlert(
          `${e.label_name ? e.label_name : e.field_name} is required`,
        );
        return false;
      } else if (
        e.required &&
        e.field_short_name == 'CT' &&
        !formData?.CT?.id
      ) {
        displayAlert(
          `${e.label_name ? e.label_name : e.field_name} is required`,
        );
        return false;
      } else if (e.required && e.field_short_name == 'IDN' && !isVerified.IDN) {
        displayAlert(
          `${e.label_name ? e.label_name : e.field_name} please verify`,
        );
        return false;
      } else if (
        e.required &&
        e.field_short_name == 'PHNO' &&
        !isVerified.PHNO
      ) {
        displayAlert(
          `${e.label_name ? e.label_name : e.field_name} please verify`,
        );
        return false;
      } else if (e.required && e.field_short_name == 'EML' && !isVerified.EML) {
        displayAlert(
          `${e.label_name ? e.label_name : e.field_name} please verify`,
        );
        return false;
      } else if (
        e.required &&
        e.field_short_name == 'DOB' &&
        !isDate18DaysOrMorePast(moment(formData.DOB).format('YYYY-MM-DD'))
      ) {
        displayAlert(`Date of birth must be 18+`);
        return false;
      } else if (
        (e.required || formData.PN != '') &&
        e.field_short_name == 'PN' &&
        !isValidPincode(formData.PN)
      ) {
        console.log('data');
        displayAlert(`please enter valid pincode`);
        return false;
      }
      return true; // Continue iterating
    });

    if (!isValid) {
      return;
    }

    if (
      formData.DOB &&
      !isDate18DaysOrMorePast(moment(formData.DOB).format('YYYY-MM-DD'))
    ) {
      displayAlert(`Date of birth must be 18+`);
      return;
    }

    let payload = {
      program_id: 1,
      role_id: routerData.user_role_id,
      PHNO: formData.PHNO,
      pan_number: formData.IDN,
      dob: formData.DOB ? `${moment(formData.DOB).format('YYYY-MM-DD')}` : '',
      anniversary: formData.DOA
        ? `${moment(formData.DOA).format('YYYY-MM-DD')}`
        : '',
      name_as_per_pan: formData.RN,
      email: formData.EML,
      longitude: '',
      latitude: '',
      solon_name: formData.ONM,
      pincode: formData.PN,
      ro_code: routerData.outlet_code,
      user_id: routerData.id,
      profile_image: formData.UI,
      address: formData.ADD,
      state_id: formData?.ST?.state_code,
      city_id: formData?.CT?.id,
      insta_id: formData.INSTA,
      // Child role manager fields
      ...(routerData.user_role_id === 12 && {
        manager_name: formData.MN,
        manager_mobile_number: formData.MMN,
        manager_email: formData.MEI,
      }),
    };
    console.log('📋 Enrollment Payload:', JSON.stringify(payload, null, 2));
    console.log(
      '✅ Submitting enrollment for role_id:',
      routerData.user_role_id,
    );
    const res = await dispatch(enrollSalon(payload));
    if (res.payload.data) {
      setModalProps(res.payload.data);
      setSuccess(true);
    }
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

  const verifyBtnClicked = (item: any) => {
    return () => {
      if (item.field_short_name === 'IDN') {
        if (formData.IDN == '' || formData.PHNO == '') {
          displayAlert(
            `${
              formData.IDN == '' ? "Owner's PAN Number" : 'Owner mobile number'
            } is required`,
          );
          return;
        }
        VerifyPan();
      } else if (item.field_short_name === 'PHNO') {
        if (formData.PHNO == '') {
          displayAlert(`Owner mobile number is required`);
          return;
        }
        const data = {
          mobile_no: formData.PHNO,
        };
        verifyMobileEmail(data, 'mobile', item.field_short_name);
      } else if (item.field_short_name === 'EML') {
        if (formData.EML == '') {
          displayAlert(`Owner email is required`);
          return;
        }
        const data = {
          email: formData.EML,
        };
        verifyMobileEmail(data, 'email', item.field_short_name);
      } else if (item.field_short_name === 'MMN') {
        if (formData.MMN == '') {
          displayAlert(`Manager mobile number is required`);
          return;
        }
        const data = {
          mobile_no: formData.MMN,
        };
        verifyMobileEmail(data, 'mobile', item.field_short_name);
      } else if (item.field_short_name === 'MEI') {
        if (formData.MEI == '') {
          displayAlert(`Manager email is required`);
          return;
        }
        const data = {
          email: formData.MEI,
        };
        verifyMobileEmail(data, 'email', item.field_short_name);
      }
    };
  };

  const verifyMobileEmail = async (
    item: any,
    type: string,
    fieldShortName: string,
  ) => {
    const payload: any = {};
    payload.user_id = routerData.id;
    if (type == 'email') {
      payload.email = item.email;
    }
    if (type == 'mobile') {
      (payload.PHNO = item.mobile_no), (payload.login_with_otp = 0);
    }
    console.log(
      `📧 ${
        type === 'email' ? 'Email' : 'Mobile'
      } Verification Payload (${fieldShortName}):`,
      payload,
    );
    const res = await dispatch(sendEntollmentOtp(payload));
    if (res.payload.data) {
      // Set modalProps with role-aware values
      // For parent role: use EML and PHNO
      // For child role: use MEI and MMN but store in EML and PHNO keys for modals
      const updatedModalProps = {...formData};

      if (type == 'email') {
        // Always use EML key for modals, but value depends on role
        updatedModalProps.EML = item.email;
      } else if (type == 'mobile') {
        // Always use PHNO key for modals, but value depends on role
        updatedModalProps.PHNO = item.mobile_no;
      }

      setModalProps(updatedModalProps);
      if (type == 'mobile') setMobile(true);
      if (type == 'email') setEmail(true);
    }
  };

  const VerifyPan = async () => {
    const payload = {
      pan_card: formData.IDN,
      mobile_number: formData.PHNO,
      program_id: 1,
    };
    console.log('payload:::', payload);
    const res = await dispatch(panValidate(payload));
    if (res.payload.data) {
      console.log('name', res.payload.data);
      setFormData((prevFormData: any) => ({
        ...prevFormData,
        RN: res.payload.data.pan_card_name,
      }));
      console.log(formData.RN);
      setModalProps((prevFormData: any) => ({
        ...prevFormData,
        ...formData,
        ...res.payload.data,
      }));
      setPan(true);
    }
  };

  const imageRemoved = () => {
    setFormData((prevFormData: any) => ({
      ...prevFormData,
      ['UI']: '',
    }));
  };

  const isVerify = (item: any) => {
    // Don't show verify button for disabled fields
    if (item?.is_disable) {
      return false;
    }
    // Parent role: verify PAN, Phone, Email
    // Child role: verify Manager Mobile and Manager Email
    if (
      item.field_short_name === 'IDN' || // PAN (parent role only)
      item.field_short_name === 'EML' || // Email
      item.field_short_name === 'PHNO' || // Phone
      item.field_short_name === 'MMN' || // Manager Mobile (child role)
      item.field_short_name === 'MEI' // Manager Email (child role)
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

  const displayAlert = (message: any) => {
    showAlert({
      title: 'Validation',
      message: message,
      cancelBtnText: 'OK',
    });
  };

  const closeModel = (value: any, type: string) => {
    if (value == 'success') {
      if (type == 'mobile') {
        setVerified((data: any) => ({
          ...data,
          PHNO: true,
          MMN: true, // Also mark manager mobile as verified
        }));
      } else if (type == 'email') {
        setVerified((data: any) => ({
          ...data,
          EML: true,
          MEI: true, // Also mark manager email as verified
        }));
      } else if (type == 'pan') {
        setVerified((data: any) => ({
          ...data,
          IDN: true,
        }));
      } else if (type == 'success') {
        navigation.navigate('OutletList');
      }
    } else {
      if (type == 'pan') {
        setFormData((prevFormData: any) => ({
          ...prevFormData,
          RN: routerData.username,
        }));
      }
    }
    setMobile(false);
    setPan(false);
    setEmail(false);
    setSuccess(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* <StatusBar backgroundColor="#ffffff" barStyle="dark-content" /> */}
      <CustomHeader title="Enrolment Form" isWhite={true} />
      <ScrollView style={styles.pageStyle} keyboardShouldPersistTaps="handled">
        <View>
          <Text style={styles.heading}>Fill Salon Details</Text>
        </View>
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
                      item.field_type === 'tel'
                        ? 'numeric'
                        : item.field_type === 'pin'
                        ? 'numeric'
                        : 'default'
                    }
                    is_verfy={isVerify(item)}
                    is_verified={isVerified[item.field_short_name]}
                    verify_text={verifyText(item)}
                    onVerfiyPress={
                      item.field_short_name === 'IDN' ||
                      item.field_short_name === 'EML' ||
                      item.field_short_name === 'PHNO' ||
                      item.field_short_name === 'MMN' ||
                      item.field_short_name === 'MEI'
                        ? verifyBtnClicked(item)
                        : undefined
                    }
                    disable={
                      item?.is_disable || isVerified[item.field_short_name]
                    }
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
                    disable={item?.is_disable == 1 ? true : false}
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
                    disable={item?.is_disable == 1 ? true : false}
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
                    disable={item?.is_disable == 1 ? true : false}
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
                    isImageCaptured={!!formData.UI}
                    isRequred={item?.required}
                    isView={false}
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
                  />
                );
              }
              return null;
            })}

            <View style={styles.button_wrapper}>
              <CustomButton
                title="Submit"
                textStyle={styles.customButtonText}
                buttonStyle={styles.customButton}
                onPress={handleSubmit}
                disabled={formData?.UI == ''}
              />
            </View>
          </View>
        </KeyboardAwareScrollView>

        <PanCardModal
          modalVisible={isPan}
          onCloseModal={e => closeModel(e, 'pan')}
          modalProps={modalProps}
        />
        <EmailModal
          modalVisible={isEmail}
          onCloseModal={e => closeModel(e, 'email')}
          modalProps={modalProps}
        />
        <SuccessModal
          modalVisible={isSuccess}
          onCloseModal={e => closeModel(e, 'success')}
          modalProps={modalProps}
        />
        <MobileModel
          modalVisible={isMobile}
          onCloseModal={e => closeModel(e, 'mobile')}
          modalProps={modalProps}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default EnrollSalon;
