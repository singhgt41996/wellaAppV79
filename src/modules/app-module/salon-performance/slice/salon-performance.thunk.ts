import { createAsyncThunk } from "@reduxjs/toolkit";
import { dashboardService, salonList } from "../services";


export const enrollSalonDetail = createAsyncThunk(
    'salonPercormance/enrollSalonDetail', async (_, thunkApi) => {
        try {
            const res = await salonList()
            return res
        } catch (error: any) {
            return thunkApi.rejectWithValue(error)
        }
    }
)

export const userDashboard = createAsyncThunk(
    'dashbaord',
    async (payload: any, thunkAPI) => {
        try {
            const responseAxios = await dashboardService(payload);
            return responseAxios;
        } catch (err) {
            return err
            // return thunkAPI.rejectWithValue(err)
        }
    },
)