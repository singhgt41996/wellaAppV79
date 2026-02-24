import { createAsyncThunk } from "@reduxjs/toolkit";
import { brandDetail } from "../services";

export const brandData = createAsyncThunk(
    'brand',
    async (vlaue: number, thunkAPI) => {
        try {
            const response = await brandDetail(vlaue);
            return response
        } catch (err) {
            return thunkAPI.rejectWithValue(err)
        }
    },
)