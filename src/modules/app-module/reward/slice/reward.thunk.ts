import { createAsyncThunk } from "@reduxjs/toolkit";
import { addAddress, addressList, cartDetail, categoryList, checkout, itemDelete, productOnFilter, rewardHistory, rewardOfferDetail, saveCart, sendOtp, state, verifyOtp } from "../services";

export const category = createAsyncThunk(
    'reward/category',
    async (product_type: number, thunkAPI) => {
        try {
            const response = await categoryList(product_type);
            return response

        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)


export const products = createAsyncThunk(
    'reward/products',
    async (payload: any, thunkAPI) => {
        try {
            const response = await productOnFilter(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const addtoCart = createAsyncThunk(
    'reward/addtoCart',
    async (payload: any, thunkAPI) => {
        try {
            const response = await saveCart(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)


export const cardData = createAsyncThunk(
    'reward/cardData',
    async (payload: any, thunkAPI) => {
        try {
            const response = await cartDetail(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)


export const cardItemDelete = createAsyncThunk(
    'reward/cardItemDelete',
    async (payload: any, thunkAPI) => {
        try {
            const response = await itemDelete(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)


export const addresses = createAsyncThunk(
    'reward/addresses',
    async (payload: any, thunkAPI) => {
        try {
            const response = await addressList(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const insertAddress = createAsyncThunk(
    'reward/insertAddress',
    async (payload: any, thunkAPI) => {
        try {
            const response = await addAddress(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)


export const stateList = createAsyncThunk(
    'reward/state',
    async (_, thunkAPI) => {
        try {
            const response = await state();
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const submitOrder = createAsyncThunk(
    'reward/submitOrder',
    async (payload: any, thunkAPI) => {
        try {
            const response = await checkout(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)


export const rewardHistortDetail = createAsyncThunk(
    'reward/rewardHistortDetail',
    async (payload: any, thunkAPI) => {
        try {
            const response = await rewardHistory(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const rewardVoucherDetail = createAsyncThunk(
    'reward/rewardVoucherDetail',
    async (payload: any, thunkAPI) => {
        try {
            const response = await rewardOfferDetail(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const sendRewardOtp = createAsyncThunk(
    'reward/sendRewardOtp',
    async (payload: any, thunkAPI) => {
        try {
            const response = await sendOtp(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)

export const verifyRewardOtp = createAsyncThunk(
    'reward/verifyRewardOtp',
    async (payload: any, thunkAPI) => {
        try {
            const response = await verifyOtp(payload);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)