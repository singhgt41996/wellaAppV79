import {createAsyncThunk} from '@reduxjs/toolkit';
import {salonChainList, salonMonthlyPurchaseData} from '../services';

export const getSalonChainList = createAsyncThunk(
  'salonChain/fetchList',
  async (userID: number, thunkAPI) => {
    try {
      const res = await salonChainList(userID);
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error?.message || 'Failed to fetch salon chain',
      );
    }
  },
);
export const getSalonMonthlyPurchaseData = createAsyncThunk(
  'salonMonthlyPurchase/fetchList',
  async (userID: number, thunkAPI) => {
    try {
      const res = await salonMonthlyPurchaseData(userID);
      return res.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error?.message || 'Failed to fetch salon monthly purchase data',
      );
    }
  },
);
