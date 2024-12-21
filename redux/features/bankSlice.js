import { authFetch } from '@/actions';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchBankDetails = createAsyncThunk(
    'bank/fetchBankDetails',
    async (token, { rejectWithValue }) => {
        try {
            const response = await authFetch('/profile/bank-details', 'GET', null, token);
            return response;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const bankSlice = createSlice({
    name: 'bank',
    initialState: {
        banks: null,
        BankLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBankDetails.pending, (state) => {
                state.BankLoading = true;
                state.error = null;
            })
            .addCase(fetchBankDetails.fulfilled, (state, action) => {
                state.banks = action.payload.data;
                state.BankLoading = false;
            })
            .addCase(fetchBankDetails.rejected, (state, action) => {
                state.error = action.payload;
                state.BankLoading = false;
            });
    },
});

export const selectbank = (state) => state.bank.banks;

export default bankSlice.reducer;
