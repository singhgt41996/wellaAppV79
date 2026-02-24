import {useSelector} from 'react-redux';
import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';
import store from '../../../../redux-store';

export const tearms = async (payload: any) => {
  try {
    console.log('termsurl ::::::', ApiUrl.termsCondition, 'params:', {
      program_id: 1,
      mobile_no: payload?.mobile_no,
    });
    const response = await ApiService.get(ApiUrl.termsCondition, {
      params: {
        program_id: 1,
        mobile_no: payload?.mobile_no,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const faq = async () => {
  try {
    const response = await ApiService.get(ApiUrl.faq);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const profileDetial = async () => {
  try {
    const response = await ApiService.get(ApiUrl.userProfile);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const profileUpload = async (payload: any) => {
  try {
    const response = await ApiService.post(
      ApiUrl.profileUpload + `?program_id=1`,
      payload,
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const notificationDetail = async () => {
  try {
    console.log('notification url ::::::', ApiUrl.notification);
    const response = await ApiService.get(ApiUrl.notification);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
