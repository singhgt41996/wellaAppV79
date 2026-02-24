import { createAsyncThunk } from "@reduxjs/toolkit"
import { faq, notificationDetail, profileDetial, profileUpload, tearms } from "../services";




export const tearmsAndCondition = createAsyncThunk(
    'profile/tearms',
    async (payload: any, thunkAPI) => {
        try {
            const response = await tearms(payload);
            return response

        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)


export const faqs = createAsyncThunk(
    'profile/faq',
    async (_, thunkAPI) => {
        try {
            const response = await faq();
            return response

        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const profileData = createAsyncThunk(
    'profile/profileData',
    async (_, thunkAPI) => {
        try {
            const response = await profileDetial();
            return response

        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const profileImageUpload = createAsyncThunk(
    'profile/profileData',
    async (payload: any, thunkAPI) => {
        try {
            const response = await profileUpload(payload);
            return response

        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const notification = createAsyncThunk(
    'profile/notification',
    async (_, thunkAPI) => {
        try {
            const responseAxios = await notificationDetail();
            return responseAxios;
        } catch (err) {
            // return err
            return thunkAPI.rejectWithValue(err)
        }
    },
)