import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';

export const getLedger = async (data: any) => {
  try {
    console.log('ledgerurl::::::', ApiUrl.ledger, 'params:', {
      program_id: 1,
      month_year: data.date,
      search: data.search,
      outlet_user_id: data.user_id,
      flag: data.flag,
    });
    const response = await ApiService.get(ApiUrl.ledger, {
      params: {
        program_id: 1,
        month_year: data.date,
        search: data.search,
        outlet_user_id: data.user_id,
        flag: data.flag,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
