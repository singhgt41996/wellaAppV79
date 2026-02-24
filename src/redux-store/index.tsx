import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {persistReducer, persistStore} from 'redux-persist';
import {authPersistConfig, rootPersistConfig} from './redux.config';
import auth from '../modules/onboarding/slice/index.slice';
import loaderSlice from './slice/loader';
import salonPerformance from '../modules/app-module/salon-performance/slice';
import AppUpdateSlice from './slice/update';
import trackYourPurchaseSlice from '../modules/app-module/track-your-purchase/slice';
import Reactotron from '../reactotron.config';

const rootReducer = combineReducers({
  AuthSlice: auth,
  LoaderSlice: loaderSlice,
  SalonPerformance: salonPerformance,
  AppUpdate: AppUpdateSlice,
  TrackYourPurchase: trackYourPurchaseSlice,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  // @ts-ignore - Reactotron enhancer
  enhancers: getDefaultEnhancers =>
    __DEV__
      ? getDefaultEnhancers().concat(Reactotron.createEnhancer!())
      : getDefaultEnhancers(),
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
