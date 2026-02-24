import {createSlice} from '@reduxjs/toolkit';
import {
  getSalonChainList,
  getSalonMonthlyPurchaseData,
} from './track_purchase.thunk';

interface TrackYourPurchaseState {
  salonList: {} | null;
  monthlyPurchaseList: {} | null;
  loading: boolean;
  error: string | null;
}

const initialState: TrackYourPurchaseState = {
  salonList: null,
  monthlyPurchaseList: null,
  loading: false,
  error: null,
};

const trackYourPurchaseSlice = createSlice({
  name: 'trackYourPurchase',
  initialState,
  reducers: {
    clearSalonChainDetails: state => {
      state.salonList = null;
    },
    clearMonthlyPurchaseDetails: state => {
      state.monthlyPurchaseList = null;
    },
  },
  extraReducers: builder => {
    builder

      // 🔵 Salon chain list
      .addCase(getSalonChainList.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSalonChainList.fulfilled, (state, action) => {
        state.loading = false;
        state.salonList = action.payload;
      })
      .addCase(getSalonChainList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // 🔵 Monthly purchase list
      .addCase(getSalonMonthlyPurchaseData.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSalonMonthlyPurchaseData.fulfilled, (state, action) => {
        state.loading = false;
        state.monthlyPurchaseList = action.payload;
      })
      .addCase(getSalonMonthlyPurchaseData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {clearSalonChainDetails, clearMonthlyPurchaseDetails} =
  trackYourPurchaseSlice.actions;

export default trackYourPurchaseSlice.reducer;
