import {ApiUrl, BaseUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';
import {axiosInstance} from '../../../../services/axios/axios.intercepter';

export const dashboardService = async () => {
  try {
    const response = await ApiService.get(ApiUrl.dashboard, {
      params: {program_id: 1},
    });
    console.log('Got Resopnse Service File in api call', response);
    return response.data;
  } catch (error: any) {
    console.log(error);
    console.log('Got Error In Service File in api call', error);
    throw new Error(error);
  }
};
