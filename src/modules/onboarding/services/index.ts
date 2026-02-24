import { ApiUrl } from "../../../services/axios/api-urls";
import ApiService from "../../../services/axios/api.service";


export const loginService = async (paylod: object) => {
    try {
        const response = await ApiService.post(ApiUrl.login, paylod); // Endpoint for your API
        return response.data;
    } catch (error: any) {
        throw new Error(error);
    }
};

export const otpService = async (paylod: object) => {
    try {
        const response = await ApiService.post(ApiUrl.verifyotp, paylod); // Endpoint for your API
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || error.message);
    }
};

export const submitPassword = async (paylod: object) => {
    try {
        const response = await ApiService.post(ApiUrl.verifyPassword, paylod); // Endpoint for your API
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || error.message);
    }
};

export const createPassword = async (paylod: object) => {
    try {
        const response = await ApiService.post(ApiUrl.setPassword, paylod); // Endpoint for your API
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || error.message);
    }
};


export const acceptTerms = async (paylod: object) => {
    try {
        const response = await ApiService.post(ApiUrl.acceptTerms, paylod); // Endpoint for your API
        return response.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || error.message);
    }
};