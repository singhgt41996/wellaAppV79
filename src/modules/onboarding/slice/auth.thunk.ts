import { createAsyncThunk } from "@reduxjs/toolkit"
import { acceptTerms, createPassword, loginService, otpService, submitPassword } from "../services"
import { navigate } from "../../../navigation/navigation.config";
import { screens } from "../../../constants";
import { startLoader, stopLoader } from "../../../redux-store/slice/loader";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const userLogin = createAsyncThunk(
    'auth/login',
    async (payload: object, thunkAPI) => {
        try {
            // thunkAPI.dispatch(startLoader())
            const response = await loginService(payload);
            // if (response.data.user_role_id == 11) {
            //     navigate('Password', { ...response.data })
            // } else {
            //     navigate('Otp', { ...response.data })
            // }
            return thunkAPI.fulfillWithValue(response.data);

        } catch (err) {
            // thunkAPI.dispatch(stopLoader())
            return thunkAPI.rejectWithValue(err)
        }
    },
)



export const userOtp = createAsyncThunk(
    'auth/otp',
    async (payload: object, thunkAPI) => {
        try {
            const response = await otpService(payload);
            return thunkAPI.fulfillWithValue(response.data);
        } catch (err) {
            return thunkAPI.rejectWithValue('')
        }
    },
)

export const verifyPassword = createAsyncThunk(
    'auth/verifyPassword',
    async (payload: object, thunkAPI) => {
        try {
            const response = await submitPassword(payload);
            return thunkAPI.fulfillWithValue(response.data);
        } catch (err) {
            return thunkAPI.rejectWithValue('')
        }
    },
)

export const userPasswordResetOtp = createAsyncThunk(
    'auth/userPasswordResetOtp',
    async (payload: object, thunkAPI) => {
        try {
            const response = await otpService(payload);
            return thunkAPI.fulfillWithValue(response.data);
        } catch (err) {
            return thunkAPI.rejectWithValue('')
        }
    },
)

export const confirmPassword = createAsyncThunk(
    'auth/confirmPassword',
    async (payload: object, thunkAPI) => {
        try {
            const response = await createPassword(payload);
            return thunkAPI.fulfillWithValue(response.data);
        } catch (err) {
            return thunkAPI.rejectWithValue('')
        }
    },
)

export const acceptTermsandCondition = createAsyncThunk(
    'auth/acceptTermsandCondition',
    async (payload: object, thunkAPI) => {
        try {
            const response = await acceptTerms(payload);
            return thunkAPI.fulfillWithValue(response.data);
        } catch (err) {
            return thunkAPI.rejectWithValue('')
        }
    },
)

export const logoutUser = createAsyncThunk(
    'auth/logout',
    async (_, thunkAPI) => {
        try {
            await AsyncStorage.clear();
            return {}; // Optionally return some value if needed
        } catch (err) {
            return thunkAPI.rejectWithValue(err);
        }
    }
);