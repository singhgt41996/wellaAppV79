import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {ScrollView, View} from 'react-native';
import {IAddAddress} from './types';
import {getStyles} from './styles';
import CustomInput from '../../../../../component/input';
import CustomSelectBoxWithLabel from '../../../../../component/dropdown-with-label';
import CustomButton from '../../../../../component/button';
import {Formik} from 'formik';
import * as Yup from 'yup';
import React, {useEffect, useState} from 'react';
import {insertAddress, stateList} from '../../slice/reward.thunk';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import AddressSuccessModal from '../../component/address-success';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

// Validation schema with Yup
const validationSchema = Yup.object().shape({
  full_name: Yup.string()
    .required('Full Name is required')
    .matches(/^[A-Za-z\s]+$/, 'Please enter valid full name'),
  mobile: Yup.string()
    .matches(/^\d{10}$/, 'Mobile must be exactly 10 digits')
    .required('Mobile is required'),
  alternative_mobile: Yup.string()
    .matches(/^\d{10}$/, 'Mobile must be exactly 10 digits')
    .required('Mobile is required'),
  address: Yup.string().required('Address is required'),
  landmark: Yup.string().required('Landmark is required'),
  state: Yup.object()
    .shape({
      id: Yup.number().required(),
      value: Yup.string().required(),
    })
    .nullable()
    .required('State is required'),
  city: Yup.string().required('City is required'),
  pincode: Yup.string()
    .matches(/^\d{6}$/, 'Pincode must be exactly 6 digits')
    .required('Pincode is required'),
  address_type: Yup.object()
    .shape({
      id: Yup.number().required(),
      value: Yup.string().required(),
    })
    .nullable()
    .required('Address type is required'),
});
const AddAddress: React.FC<IAddAddress> = ({navigation}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [formSubmit, setFormSubmit] = useState<boolean>(true);
  const dispatch = useDispatch<AppDispatch>();
  const [states, setStates] = useState<any>([]);
  const [modalVisible, setModalVisiabl] = useState<boolean>(false);
  const addressType = [
    {id: 1, value: 'Home'},
    {id: 2, value: 'Office'},
    {id: 3, value: 'Other'},
  ];

  useEffect(() => {
    getState();
  }, []);

  const getState = async () => {
    const res = await dispatch(stateList());
    console.log('state::::', res.payload.data);
    setStates(res.payload.data);
  };

  const submitAddress = async (data: any) => {
    const payload = {
      program_id: 1,
      full_name: data.full_name,
      mobile_no: data.mobile,
      alternative_mobile_no: data.alternative_mobile,
      address: data.address,
      landmark: data.landmark,
      state_code: data.state.id,
      city: data.city,
      pincode: data.pincode,
      type: data.address_type.id,
    };
    console.log(payload);
    const res = await dispatch(insertAddress(payload));
    if (res.payload.data) {
      setModalVisiabl(true);
    }
  };

  const closeModal = () => {
    navigation.pop();
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Reward" isWhite={false} />
      <ScrollView style={styles.pageView} showsVerticalScrollIndicator={false}>
        <Formik
          initialValues={{
            full_name: '',
            mobile: '',
            alternative_mobile: '',
            address: '',
            landmark: '',
            state: null,
            city: '',
            pincode: '',
            address_type: null,
          }}
          validationSchema={validationSchema}
          onSubmit={values => {
            submitAddress(values);
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            setFieldValue,
          }) => (
            <View>
              <CustomInput
                placeholder={'Full Name *'}
                // keyboardType={item.field_type === 'tel' ? 'numeric' : 'default'}
                keyboardType={'default'}
                onChangeText={handleChange('full_name')}
                onBlur={handleBlur('full_name')}
                value={values.full_name}
              />
              {formSubmit && errors.full_name && (
                <Text style={styles.errorText}>{errors.full_name}</Text>
              )}
              <CustomInput
                placeholder={'Mobile number *'}
                onChangeText={handleChange('mobile')}
                onBlur={handleBlur('mobile')}
                value={values.mobile}
                keyboardType="numeric"
                maxLength={10}
              />
              {formSubmit && errors.mobile && (
                <Text style={styles.errorText}>{errors.mobile}</Text>
              )}
              <CustomInput
                placeholder={'Alternative Mobile number'}
                onChangeText={handleChange('alternative_mobile')}
                onBlur={handleBlur('alternative_mobile')}
                value={values.alternative_mobile}
                keyboardType="numeric"
                maxLength={10}
              />
              {formSubmit && errors.alternative_mobile && (
                <Text style={styles.errorText}>
                  {errors.alternative_mobile}
                </Text>
              )}
              <CustomInput
                placeholder={'Address *'}
                keyboardType={'default'}
                onChangeText={handleChange('address')}
                onBlur={handleBlur('address')}
                value={values.address}
              />
              {formSubmit && errors.address && (
                <Text style={styles.errorText}>{errors.address}</Text>
              )}
              <CustomInput
                placeholder={'Landmark *'}
                keyboardType={'default'}
                onChangeText={handleChange('landmark')}
                onBlur={handleBlur('landmark')}
                value={values.landmark}
              />
              {formSubmit && errors.landmark && (
                <Text style={styles.errorText}>{errors.landmark}</Text>
              )}
              <CustomSelectBoxWithLabel
                options={states}
                selectedValue={values.state}
                title={'State'}
                labelKey="value"
                valueKey="id"
                onSelect={value => setFieldValue('state', value)}
              />
              {formSubmit && errors.state && (
                <Text style={styles.errorText}>{errors.state}</Text>
              )}
              <CustomInput
                placeholder={'City'}
                keyboardType={'default'}
                onChangeText={handleChange('city')}
                onBlur={handleBlur('city')}
                value={values.city}
              />
              {formSubmit && errors.city && (
                <Text style={styles.errorText}>{errors.city}</Text>
              )}
              <CustomInput
                placeholder={'Pincode *'}
                onChangeText={handleChange('pincode')}
                onBlur={handleBlur('pincode')}
                value={values.pincode}
                keyboardType="numeric"
                maxLength={6}
              />
              {formSubmit && errors.pincode && (
                <Text style={styles.errorText}>{errors.pincode}</Text>
              )}
              <CustomSelectBoxWithLabel
                options={addressType}
                selectedValue={values.address_type}
                title={'Address Type *'}
                labelKey="value"
                valueKey="id"
                onSelect={value => setFieldValue('address_type', value)}
              />
              {formSubmit && errors.address_type && (
                <Text style={styles.errorText}>{errors.address_type}</Text>
              )}
              <CustomButton
                title="Submit"
                onPress={handleSubmit}
                buttonStyle={styles.buttonStyle}
                textStyle={styles.buttonTextStyle}
              />
            </View>
          )}
        </Formik>
      </ScrollView>
      {modalVisible && (
        <AddressSuccessModal
          onCloseModal={closeModal}
          modalVisible={modalVisible}
        />
      )}
    </SafeAreaView>
  );
};

export default AddAddress;
