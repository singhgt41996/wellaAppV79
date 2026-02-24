import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: false
};

const yourSlice = createSlice({
    name: 'loaderSlice',
    initialState,
    reducers: {
        startLoader: (state) => {
            state.value = true;
        },
        stopLoader: (state) => {
            state.value = false;
        },
    },
});

export const { startLoader, stopLoader } = yourSlice.actions;
export default yourSlice.reducer;