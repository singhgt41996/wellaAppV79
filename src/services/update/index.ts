import DeviceInfo from 'react-native-device-info';
import ApiService from '../axios/api.service';
import {ApiUrl} from '../axios/api-urls';
import {Linking, Platform} from 'react-native';
import showAlert from '../../component/alert';
import store from '../../redux-store';
import {setUpdateInfo} from '../../redux-store/slice/update';

export const getAppInfo = async () => {
  try {
    const version = await DeviceInfo.getVersion();
    ApiService.get(ApiUrl.getAppInfo, {params: {program_id: 1}})
      .then((res: any) => {
        const apiRes = res?.data?.data?.app_info[0];
        console.log(apiRes);
        console.log(
          `appVersion::::  ${version} apiandoridVersion:::${apiRes?.current_android_version} apiiosVersion:::${apiRes?.current_ios_version}`,
        );
        if (apiRes?.type == 1) {
          if (Platform.OS == 'android') {
            if (
              parseFloat(apiRes?.current_android_version) > parseFloat(version)
            ) {
              console.log('version:::', version);
              let updateData = {
                title: 'Update Available!',
                info: 'A new version of the app is available. Please update to the latest version.',
                is_app_block: true,
                is_button_enable: true,
                ...apiRes,
              };
              store.dispatch(setUpdateInfo(updateData));
            } else {
              console.log('version::: APP IS UP TO DATE');
              let updateData = {
                is_app_block: false,
              };
              store.dispatch(setUpdateInfo(updateData));
            }
          }
          if (Platform.OS == 'ios') {
            if (parseFloat(apiRes?.current_ios_version) > parseFloat(version)) {
              console.log('version:::', version);
              let updateData = {
                title: 'Update Available!',
                info: 'A new version of the app is available. Please update to the latest version.',
                is_app_block: true,
                is_button_enable: true,
                ...apiRes,
              };
              store.dispatch(setUpdateInfo(updateData));
            } else {
              console.log('version::: APP IS UP TO DATE');
              let updateData = {
                is_app_block: false,
              };
              store.dispatch(setUpdateInfo(updateData));
            }
          }
        }
        if (apiRes?.type == 2) {
          let updateData = {
            title: 'Maintenance',
            info: 'App is under maintenance, Will be back online shortly.',
            is_app_block: true,
            is_button_enable: false,
          };
          store.dispatch(setUpdateInfo(updateData));
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
  } catch (error) {
    console.error('Error fetching app version:', error);
  }
};
