import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';

export const salonChainList = async (user_id: any) => {
  try {
    const res = await ApiService.get(ApiUrl.salonChainList, {
      params: {program_id: 1, user_id: user_id},
    });
    console.log('salonChainList response in the api', res);
    console.log('salonChainList response in the api :::::::::::::::', res.data);
    return res.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
export const salonMonthlyPurchaseData = async (user_id: any) => {
  try {
    const res = await ApiService.get(ApiUrl.trackSalonsPurchase, {
      params: {program_id: 1, user_id: user_id},
    });
    console.log('monthlyPurchaseData response in the api', res);
    console.log(
      'monthlyPurchaseData response in the api :::::::::::::::',
      res.data,
    );
    return res.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
