import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';
import {axiosInstance} from '../../../../services/axios/axios.intercepter';

export const salonOutletList = async () => {
  try {
    const response = await ApiService.get(ApiUrl.salonList, {
      params: {program_id: 1, campaign_id: ''},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const listDynamicFilds = async (roleId?: number) => {
  try {
    const response = await ApiService.get(ApiUrl.dynamicRoleFields, {
      params: {program_id: 1, role_id: roleId || 11},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const validatePan = async (payload: any) => {
  try {
    const response = await axiosInstance.post(ApiUrl.panValidate, payload);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const SendOtp = async (payload: any) => {
  try {
    const response = await axiosInstance.post(
      ApiUrl.sendEnrollmentOtp,
      payload,
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
export const ValidateOtp = async (payload: any) => {
  try {
    const response = await axiosInstance.post(
      ApiUrl.verifyEnrollmentOtp,
      payload,
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const SubmitSalon = async (payload: any) => {
  try {
    const response = await axiosInstance.post(ApiUrl.enrollSalon, payload);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const CityByState = async (id: number) => {
  try {
    console.log('url:::', ApiUrl.cityData + `?program_id=1&state_id=${id}`);
    const response = await axiosInstance.get(
      ApiUrl.cityData + '?program_id=1&state_id=' + id,
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
