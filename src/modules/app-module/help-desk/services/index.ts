import {ApiUrl} from '../../../../services/axios/api-urls';
import ApiService from '../../../../services/axios/api.service';

export const getReasons = async () => {
  try {
    const response = await ApiService.get(ApiUrl.helpdeskReason);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const createTicket = async (paylaod: any) => {
  try {
    const response = await ApiService.post(ApiUrl.createTicket, paylaod);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const listTickets = async (id: any) => {
  try {
    const response = await ApiService.get(ApiUrl.listTicket, {
      params: {program_id: 1, ticket_id: id},
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const replyTicket = async (paylaod: any) => {
  try {
    const response = await ApiService.post(ApiUrl.replyTicket, paylaod);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
};
