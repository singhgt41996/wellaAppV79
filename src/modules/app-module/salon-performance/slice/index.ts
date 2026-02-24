import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: {}
};

const yourSlice = createSlice({
    name: 'salonPerformance',
    initialState,
    reducers: {
        setSalonPerformance: (state, action) => {
            // Correctly update state.value with the action payload
            state.value = action.payload;
        },
        clearSalonPerformance: (state) => {
            state.value = {};
        },
    },
});

export const { setSalonPerformance, clearSalonPerformance } = yourSlice.actions;
export default yourSlice.reducer;
