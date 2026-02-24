import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';

export const salonList = async () => {
  try {
    const res = await ApiService.get(ApiUrl.salonList, {
      params: {program_id: 1},
    });
    return res;
  } catch (error: any) {
    throw Error(error);
  }
};

export const dashboardService = async (id: any) => {
  try {
    console.log('dashurl::', ApiUrl.dashboard, 'params:', {
      program_id: 1,
      user_id: id,
    });
    const response = await ApiService.get(ApiUrl.dashboard, {
      params: {program_id: 1, user_id: id},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
