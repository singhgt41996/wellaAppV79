import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';

export const categoryList = async (product_type: number) => {
  try {
    console.log('url:::::', ApiUrl.rewardsCategoryList, 'params:', {
      program_id: 1,
      product_type,
    });
    const response = await ApiService.get(ApiUrl.rewardsCategoryList, {
      params: {program_id: 1, product_type},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const productOnFilter = async (data: any) => {
  try {
    const response = await ApiService.get(ApiUrl.getProductsOnFilter, {
      params: {
        program_id: 1,
        product_type: data?.product_type,
        categories_id: data?.id,
        start_point: '',
        end_point: '',
        search: '',
        product_id: data?.product_id,
        user_id: data?.user_id,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const saveCart = async (data: any) => {
  try {
    const response = await ApiService.post(ApiUrl.savecartRewards, data, {
      params: {program_id: 1},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const cartDetail = async (user_id: any) => {
  try {
    const response = await ApiService.get(ApiUrl.getCartDetails, {
      params: {program_id: 1, user_id},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const itemDelete = async (payload: any) => {
  try {
    const response = await ApiService.post(
      ApiUrl.deleteProductInCart,
      payload,
      {params: {program_id: 1}},
    );
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const addressList = async (user_id: any) => {
  try {
    const response = await ApiService.get(ApiUrl.getAddressList, {
      params: {program_id: 1, user_id},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const addAddress = async (payload: any) => {
  try {
    const response = await ApiService.post(ApiUrl.addAddress, payload);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const state = async () => {
  try {
    const response = await ApiService.get(ApiUrl.getStateList, {
      params: {program_id: 1},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const checkout = async (payload: any) => {
  try {
    const response = await ApiService.post(ApiUrl.checkout, payload);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const rewardHistory = async (payload: any) => {
  try {
    const response = await ApiService.get(ApiUrl.rewardsHistory, {
      params: {
        program_id: 1,
        user_id: payload?.user_id,
        product_type: payload?.type,
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const rewardOfferDetail = async (payload: any) => {
  try {
    const response = await ApiService.get(ApiUrl.offerDetails, {
      params: {program_id: 1, order_id: payload?.order_id},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const sendOtp = async (payload: any) => {
  try {
    const response = await ApiService.post(ApiUrl.sendRewardOtp, payload, {
      params: {program_id: 1},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const verifyOtp = async (payload: any) => {
  try {
    const response = await ApiService.post(ApiUrl.verifyRewardOtp, payload, {
      params: {program_id: 1},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
