import { authFetch } from '@/actions';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchWallet = createAsyncThunk(
    'wallet/fetchWallet',
    async (token, { rejectWithValue }) => {
        try {
            const response = await authFetch('/wallet/user', 'GET', null, token);
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.message);
        }
    }
);

const walletSlice = createSlice({
    name: 'wallet',
    initialState: {
        wallet: [],
        wLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWallet.pending, (state) => {
                state.wLoading = true;
                state.error = null;
            })
            .addCase(fetchWallet.fulfilled, (state, action) => {
                state.wallet = action.payload.data.rows;
                state.wLoading = false;
            })
            .addCase(fetchWallet.rejected, (state, action) => {
                state.error = action.payload;
                state.wLoading = false;
            });
    },
});

export const selectWallet = (state) => state.wallet.wallet;
export const selectWalletLoading = (state) => state.wallet.wLoading;
export const selectWalletError = (state) => state.wallet.error;

export default walletSlice.reducer;
