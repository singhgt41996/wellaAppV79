import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  salonOutletList,
  listDynamicFilds,
  validatePan,
  SendOtp,
  ValidateOtp,
  SubmitSalon,
  CityByState,
} from '../services';
import {ApiUrl, BaseUrl} from '../../../../services/axios/api-urls';
import store from '../../../../redux-store';

export const salonList = createAsyncThunk(
  'enrollment/list',
  async (_, thunkAPI) => {
    try {
      const responseAxios = await salonOutletList();
      return responseAxios;
    } catch (err) {
      return err;
      // return thunkAPI.rejectWithValue(err)
    }
  },
);

export const dynamicFields = createAsyncThunk(
  'enrollment/dynamicFiled',
  async (roleId?: number, thunkAPI) => {
    try {
      const responseAxios = await listDynamicFilds(roleId);
      return responseAxios;
    } catch (err) {
      return err;
      // return thunkAPI.rejectWithValue(err)
    }
  },
);

export const panValidate = createAsyncThunk(
  'enrollment/validatePan',
  async (payload: object, thunkAPI) => {
    try {
      const responseAxios = await validatePan(payload);
      return responseAxios;
    } catch (err) {
      return err;
      // return thunkAPI.rejectWithValue(err)
    }
  },
);

export const sendEntollmentOtp = createAsyncThunk(
  'enrollment/validatePan',
  async (payload: object, thunkAPI) => {
    try {
      const responseAxios = await SendOtp(payload);
      return responseAxios;
    } catch (err) {
      return err;
      // return thunkAPI.rejectWithValue(err)
    }
  },
);
export const verifyEnrollmentOtp = createAsyncThunk(
  'enrollment/validatePan',
  async (payload: object, thunkAPI) => {
    try {
      const responseAxios = await ValidateOtp(payload);
      return responseAxios;
    } catch (err) {
      return err;
      // return thunkAPI.rejectWithValue(err)
    }
  },
);

export const enrollSalon = createAsyncThunk(
  'enrollment/enrollSalon',
  async (payload: object, thunkAPI) => {
    try {
      const responseAxios = await SubmitSalon(payload);
      return responseAxios;
    } catch (err) {
      return err;
      // return thunkAPI.rejectWithValue(err)
    }
  },
);

export const cityList = createAsyncThunk(
  'enrollment/cityList',
  async (id: number, thunkAPI) => {
    try {
      const responseAxios = await CityByState(id);
      return responseAxios;
    } catch (err) {
      return err;
      // return thunkAPI.rejectWithValue(err)
    }
  },
);
