import {ScrollView, TextInput, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getStyles} from './styles';
import CustomHeader from '../../../../../component/header';
import {IProfilePage} from './types';
import CustomInput from '../../../../../component/input';
import CustomSelectBoxWithLabel from '../../../../../component/dropdown-with-label';
import DateInputWithPicker from '../../../../../component/date-time';
import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {profileData} from '../../slice/user-profile.thunk';
import {AppDispatch} from '../../../../../redux-store';
import moment from 'moment';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const ProfilePage: React.FC<IProfilePage> = () => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const dispatch = useDispatch<AppDispatch>();
  const [userData, setUserData] = useState<any>({});
  useEffect(() => {
    getUserDetail();
  }, []);

  const getUserDetail = async () => {
    const res: any = await dispatch(profileData());
    setUserData(res.payload.data);
    console.log('profile api', res.payload.data);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Profile" isWhite={false} />
      <ScrollView style={styles.pageView}>
        <View>
          <Text style={styles.heading}>Profile</Text>
        </View>
        <View style={{marginBottom: 30}}>
          <CustomInput
            placeholder={'Salon Code'}
            onChangeText={e => console.log('')}
            value={userData?.salon_code} // Correctly bind value
            keyboardType={'default'}
            disable={true}
          />
          <CustomInput
            placeholder={'Salon Name'}
            onChangeText={e => console.log('')}
            value={userData?.outlet_name} // Correctly bind value
            keyboardType={'default'}
            disable={true}
          />
          <CustomSelectBoxWithLabel
            options={[]}
            selectedValue={{id: userData.city_id, name: userData.city}}
            onSelect={e => console.log(e)}
            title={'State'}
            labelKey="name"
            valueKey="id"
            disable={true}
          />
          <CustomSelectBoxWithLabel
            options={[]}
            selectedValue={{id: userData.state_id, name: userData.state}}
            onSelect={e => console.log(e)}
            title={'City'}
            labelKey="name"
            valueKey="id"
            disable={true}
          />

          <CustomInput
            placeholder={'Pan Number'}
            onChangeText={e => console.log('')}
            value={userData?.pan_number} // Correctly bind value
            keyboardType={'default'}
            is_verfy={true}
            is_verified={true}
            verify_text={''}
            disable={true}
          />
          <CustomInput
            placeholder={'Name'}
            onChangeText={e => console.log('')}
            value={userData?.display_name} // Correctly bind value
            keyboardType={'default'}
            disable={true}
          />
          <CustomInput
            placeholder={'Mobile Number'}
            onChangeText={e => console.log('')}
            value={userData?.mobile} // Correctly bind value
            keyboardType={'default'}
            is_verfy={true}
            is_verified={true}
            verify_text={''}
            disable={true}
          />
          <CustomInput
            placeholder={'Email'}
            onChangeText={e => console.log('')}
            value={userData?.email} // Correctly bind value
            keyboardType={'default'}
            is_verfy={true}
            is_verified={true}
            verify_text={''}
            disable={true}
          />

          <DateInputWithPicker
            label={"Owner's Date of Birth"}
            placeholder="Select date"
            selectedDate={userData?.dob}
            onSelectDate={e => console.log(e)}
            disabled={true}
          />
          <DateInputWithPicker
            label={"Owner's Salon Anniversary Date"}
            placeholder="Select date"
            selectedDate={userData?.doa}
            onSelectDate={e => console.log(e)}
            disabled={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfilePage;
