import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';

export const schemeList = async (user_id: any) => {
  try {
    const res = await ApiService.get(
      ApiUrl.scheme + `?program_id=1&user_id=${user_id}`,
    );
    console.log('schemes response in the api', res);
    console.log('schemes response in the api :::::::::::::::', res.data);
    return res.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
