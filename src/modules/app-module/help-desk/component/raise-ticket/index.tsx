import {
  Pressable,
  TextInput,
  View,
  TouchableOpacity,
  Linking,
} from 'react-native';
import CustomButton from '../../../../../component/button';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import CustomSelectBox from '../../../../../component/dropdown';
import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../../../redux-store';
import {
  listTicketData,
  reasonList,
  submitTicket,
} from '../../slice/helpdesk.thunk';
import {picImage} from '../../../../../services/midea';
import {boolean} from 'yup';
import SuccessModal from '../success-modal';
import {flag} from '../../../../../assets/images/svg';
import showAlert from '../../../../../component/alert';
import {useNavigation} from '@react-navigation/native';
import {RaiseTicket} from './types';
import Text from '../../../../../component/text';
import {selectImage} from '../../../../../services/midea/gallery';
import MediaActionSheet from '../../../../../component/media-action-sheet';
import {useAppTheme} from '../../../../../constants/theme';

const RaiseNewTicket: React.FC<RaiseTicket> = ({onPress}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation();
  const [formGroup, setFormGroup] = useState<any>({
    reason: null,
    resonText: '',
    image: '',
  });
  const [reasons, setReasons] = useState<any>([]);
  const [isFormSubmmited, setFormSubmmited] = useState<boolean>(false);
  const [isMediaModel, setMediaModel] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const [isSuccessModal, setSuccessModal] = useState<any>({
    isVisable: false,
    data: {},
  });
  const [submittedQuery, setSubmittedQuery] = useState<any>([]);
  const phoneNumber: any = '08040554896';

  useEffect(() => {
    getReason();
    submittedData();
  }, []);

  const getReason = async () => {
    const res: any = await dispatch(reasonList());
    console.log(res.payload.data);
    setReasons(res.payload.data.reason_list);
  };

  const submittedData = async () => {
    const res: any = await dispatch(listTicketData(''));
    if (res.payload.data) setSubmittedQuery(res.payload.data);
  };

  const closeMediaModel = (res: any) => {
    console.log(res);
    setMediaModel(false);
    if (res != 'Close') {
      callMediaService(res);
    }
  };

  const captureImg = async () => {
    callMediaService('gallery');
    return;
    setMediaModel(true);
  };

  const callMediaService = async (value: any) => {
    const result: any =
      value == 'Camera' ? await picImage() : await selectImage();
    console.log('res :::', result);

    if (result && !result.didCancel) {
      setFormGroup((data: any) => ({
        ...data,
        image: result,
      }));
    }
  };

  const removeImg = () => {
    setFormGroup((data: any) => ({
      ...data,
      image: '',
    }));
  };
  const onChangeFields = (e: any, field: any) => {
    if (field == 'select') {
      setFormGroup((data: any) => ({
        ...data,
        reason: e,
      }));
    } else if (field == 'text') {
      setFormGroup((data: any) => ({
        ...data,
        resonText: e,
      }));
    }
  };

  const submitFrom = async () => {
    console.log(formGroup);
    if (formGroup.resonText == '' || !formGroup.reason['reason']) {
      console.log('invliad');
      setFormSubmmited(true);
      return;
    }
    const foundIndex = submittedQuery.findIndex(
      (x: any) =>
        x.reason == formGroup.reason['reason'] &&
        (x.ticket_status == 0 || x.ticket_status == 2),
    );
    if (foundIndex == -1) {
      createNewTicket();
    } else {
      oldTicket(foundIndex);
    }
  };

  const oldTicket = (value: any) => {
    showAlert({
      title: 'Help Desk',
      message: `You already have an open ticket for ${formGroup.reason['reason']} , do you want to raise a new ticket or reply to existing one?`,
      cancelBtnText: 'New Ticket',
      actionBtnText: 'Reply',
      onAction: async () => {
        console.log('reply');
        onPress(value);
      },
      onCancelAction: async () => {
        await createNewTicket();
      },
    });
  };

  const createNewTicket = async () => {
    let payload = {
      issue: formGroup.resonText,
      reason: formGroup.reason.reason,
      image: formGroup.image,
    };
    const res = await dispatch(submitTicket(payload));
    if (res.payload.data) {
      console.log('sdfghjgfds', res.payload.data);
      setSuccessModal((data: any) => ({
        ...data,
        data: res.payload.data,
        isVisable: true,
      }));
    }
  };

  const closeModel = () => {
    setSuccessModal((data: any) => ({
      ...data,
      isVisable: false,
    }));
    setFormSubmmited(false);
    setFormGroup((data: any) => ({
      ...data,
      reason: {},
      resonText: '',
      image: '',
    }));
    submittedData();
  };

  const handleDial = () => {
    const url = `tel:${phoneNumber}`;

    Linking.canOpenURL(url)
      .then(supported => {
        if (supported) {
          return Linking.openURL(url);
        }
      })
      .catch(err => {
        console.error('An error occurred', err);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        We are here to help, so please get in touch with us
      </Text>
      <View>
        <Text style={styles.common_heading}>What problem you are facing?</Text>
        <View style={styles.selectWrapper}>
          <CustomSelectBox
            options={reasons}
            selectedValue={formGroup.reason}
            onSelect={e => onChangeFields(e, 'select')}
            labelKey="reason"
            valueKey="id"
            height={50}
            placeHolder="What problem you are facing?"
          />

          {isFormSubmmited && !formGroup?.reason?.['reason'] && (
            <Text style={styles.errorMsg}>required</Text>
          )}
        </View>
      </View>
      <View>
        <Text style={styles.common_heading}>Tell us what can be Improved?</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={3}
          placeholder="Tell us what can be Improved?"
          value={formGroup.resonText}
          onChangeText={e => onChangeFields(e, 'text')}
          allowFontScaling={false}
          placeholderTextColor="#A1A1A1"
        />
        {isFormSubmmited && formGroup.resonText == '' && (
          <Text style={styles.errorMsg}>required</Text>
        )}
      </View>
      {formGroup.image == '' && (
        <TouchableOpacity style={styles.attchment_wrapper} onPress={captureImg}>
          <View style={styles.attchment_img}>
            <Images.Svg.Upload />
          </View>
          <Text style={styles.add_attachment_text}>Add Attachment</Text>
        </TouchableOpacity>
      )}
      {formGroup.image !== '' && (
        <View style={styles.attchment_selected_wrapper}>
          <View style={styles.selected_img_wrapper}>
            <Images.Svg.File />
          </View>
          <Text style={styles.file_text}>Attachment.png</Text>
          <TouchableOpacity
            style={styles.delete_img_wrapper}
            onPress={removeImg}>
            <Images.Svg.Delete />
          </TouchableOpacity>
        </View>
      )}
      <CustomButton
        title="Submit"
        buttonStyle={styles.button_style}
        textStyle={styles.button_text_style}
        onPress={submitFrom}
      />
      <View>
        <Text style={styles.common_heading}>Give A Call On</Text>
        <TouchableOpacity style={styles.misscall_btn} onPress={handleDial}>
          <View style={styles.misscall_img}>
            <Images.Svg.Phone />
          </View>
          <Text style={styles.misscall_btn_text}>{phoneNumber}</Text>
        </TouchableOpacity>
        {/* <Text style={styles.common_heading}>
                    You can also write to us on
                </Text>
                <Text style={styles.email}>
                    wellaplus@bigcity.in
                </Text> */}
      </View>
      <View style={styles.query_open_wrapper}>
        <View style={styles.queryFlex}>
          <Text>
            <Text style={styles.query_text}>
              All the queries will be responded within
            </Text>
            <Text style={styles.query_text_bold}> 24 </Text>
            <Text style={styles.query_text}> to </Text>
            <Text style={styles.query_text_bold}> 48 </Text>
            <Text style={styles.query_text}>
              business hours and will be resolved based on the nature of the
              query.
            </Text>
          </Text>
        </View>
        <View style={styles.queryFlex}>
          <Text style={styles.query_text}>
            Customer service available Monday to Friday,
          </Text>
          <Text style={styles.query_text_bold}>10:30 AM</Text>
          <Text style={styles.query_text}>to</Text>
          <Text style={styles.query_text_bold}>5:30 PM</Text>
          <Text style={styles.query_text}>(Excluding public holidays)</Text>
        </View>
      </View>
      <SuccessModal
        modalVisible={isSuccessModal?.isVisable}
        onCloseModal={closeModel}
        data={isSuccessModal?.data}
      />
      <MediaActionSheet
        modalVisible={isMediaModel}
        onCloseModal={e => closeMediaModel(e)}
      />
    </View>
  );
};

export default RaiseNewTicket;
