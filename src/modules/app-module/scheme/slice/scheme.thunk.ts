import { createAsyncThunk } from "@reduxjs/toolkit";
import { schemeList } from "../services";


export const schemeDetail = createAsyncThunk(
    'schemes/schemeDetail',
    async (user_id: any, thunkAPI) => {
        try {
            const res = await schemeList(user_id)
            return res
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error)
        }
    }
)