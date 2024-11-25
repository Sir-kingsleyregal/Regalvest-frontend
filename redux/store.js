import { configureStore } from '@reduxjs/toolkit';
import generalReducer from './features/generalSlice'
import walletSlice from './features/walletSlice'
import investmentSlice from './features/investmentSlice'

export const store = configureStore({
    reducer: {
        wallet: walletSlice,
        general: generalReducer,
        investment: investmentSlice,
    },
});
