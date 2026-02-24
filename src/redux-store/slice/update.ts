import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: {}
};

const yourSlice = createSlice({
    name: 'AppUpdateSlice',
    initialState,
    reducers: {
        setUpdateInfo: (state, actions) => {
            state.value = actions.payload;
        },
        clearUpdateInfo: (state) => {
            state.value = {};
        },
    },
});

export const { setUpdateInfo, clearUpdateInfo } = yourSlice.actions;
export default yourSlice.reducer;