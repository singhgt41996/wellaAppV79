import { createAsyncThunk } from "@reduxjs/toolkit"
import { getMembership } from "../service";


export const membershipData = createAsyncThunk(
    'enrollment/list',
    async (_, thunkAPI) => {
        try {
            const responseAxios = await getMembership();
            return responseAxios;
        } catch (err) {
            return err
        }
    },
)
