import { createAsyncThunk } from "@reduxjs/toolkit"
import { getLedger } from "../service";



export const ledgerDeatail = createAsyncThunk(
    'ledger/list',
    async (payload: any, thunkAPI) => {
        try {
            const responseAxios = await getLedger(payload);
            return responseAxios;
        } catch (err) {
            return err
        }
    },
)
