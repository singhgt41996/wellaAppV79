import {createAsyncThunk} from '@reduxjs/toolkit';
import {dashboardService} from '../services';
import {ApiUrl, BaseUrl} from '../../../../services/axios/api-urls';
import store from '../../../../redux-store';

export const userDashboard = createAsyncThunk(
  'dashbaord',
  async (_, thunkAPI) => {
    try {
      const responseAxios = await dashboardService();
      console.log('Succesfull Response in the thunk', responseAxios);
      return responseAxios;
    } catch (err) {
      console.log('Failed Response in the thunk', err);
      return thunkAPI.rejectWithValue(err);
    }
  },
);
