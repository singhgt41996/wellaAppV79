import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';

export const brandDetail = async (value: any) => {
  try {
    const response = await ApiService.get(ApiUrl.brandZone, {
      params: {program_id: 1, type: value},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
