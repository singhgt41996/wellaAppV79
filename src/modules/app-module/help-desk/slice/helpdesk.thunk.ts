import { createAsyncThunk } from "@reduxjs/toolkit"
import { createTicket, getReasons, listTickets, replyTicket } from "../services";



export const reasonList = createAsyncThunk(
    'helpdesk/reasonList',
    async (_, thunkAPI) => {
        try {
            const responseAxios = await getReasons();
            return responseAxios;
        } catch (err) {
            return err
        }
    },
)

export const submitTicket = createAsyncThunk(
    'helpdesk/submitTicket',
    async (payload: object, thunkAPI) => {
        try {
            const responseAxios = await createTicket(payload);
            return responseAxios;
        } catch (err) {
            return err
        }
    },
)
export const listTicketData = createAsyncThunk(
    'helpdesk/listTicketData',
    async (payload: any, thunkAPI) => {
        try {
            const responseAxios = await listTickets(payload);
            return responseAxios;
        } catch (err) {
            return err
        }
    },
)
export const submitTicketReply = createAsyncThunk(
    'helpdesk/submitTicketReply',
    async (payload: object, thunkAPI) => {
        try {
            const responseAxios = await replyTicket(payload);
            return responseAxios;
        } catch (err) {
            return err
        }
    },
)
