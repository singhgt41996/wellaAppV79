


import { ApiUrl } from "../../../../services/axios/api-urls";
import ApiService from "../../../../services/axios/api.service";

export const getMembership = async () => {
    try {
        const response = await ApiService.get(ApiUrl.membership);
        return response.data;
    } catch (error: any) {
        throw new Error(error);
    }
};



