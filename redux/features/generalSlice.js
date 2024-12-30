import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const fetchFaqs = createAsyncThunk('general/fetchFaqs', async () => {
    const response = await axios.get(`${BASE_URL}/faq/all`);
    return response.data;
});

export const fetchTest = createAsyncThunk('general/fetchTest', async () => {
    const response = await axios.get(`${BASE_URL}/testimonial`);
    return response.data;
});

export const fetchCompanyDetails = createAsyncThunk('general/fetchCompanyDetails', async () => {
    const response = await axios.get(`${BASE_URL}/profile/company-details`);
    return response.data;
});

export const fetchFiatCurrency = createAsyncThunk('general/fetchFiatCurrency', async () => {
    const response = await axios.get(`${BASE_URL}/wallet/currency/fiat`);
    return response.data;
});

export const fetchCryptoCurrency = createAsyncThunk('general/fetchCryptoCurrency', async () => {
    const response = await axios.get(`${BASE_URL}/wallet/currency/crypto`);
    return response.data;
});

export const fetchSavingsPackages = createAsyncThunk(
    'general/fetchSavingsPackages',
    async () => {
        const response = await axios.get(`${BASE_URL}/savings/packages/all`);
        return response.data;
    }
);

const generalSlice = createSlice({
    name: 'general',
    initialState: {
        faq: [],
        crypto_currency: [],
        fiat_currency: [],
        testimonial: [],
        // faq: [],
        companyDetails: null,
        savings_packages: [],
    },
    reducers: {},
    extraReducers: (builder) => {

        builder.addCase(fetchFaqs.fulfilled, (state, action) => {
            state.faq = action.payload.data;
        });

        builder.addCase(fetchTest.fulfilled, (state, action) => {
            state.testimonial = action.payload.data.rows;
        });

        builder.addCase(fetchCryptoCurrency.fulfilled, (state, action) => {
            state.crypto_currency = action.payload.data;
        });

        builder.addCase(fetchFiatCurrency.fulfilled, (state, action) => {
            state.fiat_currency = action.payload.data;
        });

        builder.addCase(fetchCompanyDetails.fulfilled, (state, action) => {
            state.companyDetails = action.payload.data[0];
        });

        // Savings Packages
        builder
            .addCase(fetchSavingsPackages.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSavingsPackages.fulfilled, (state, action) => {
                state.savings_packages = action.payload.data;
                state.loading = false;
            })
            .addCase(fetchSavingsPackages.rejected, (state, action) => {
                state.error = action.error.message;
                state.loading = false;
            });

    },
});

// Selectors
export const selectFaqs = (state) => state.general.faq;
export const selectCryptoCurrency = (state) => state.general.crypto_currency;
export const selectFiatCurrency = (state) => state.general.fiat_currency;
export const selectCompanyDetails = (state) => state.general.companyDetails;
export const selectsavings_packages = (state) => state.general.savings_packages;

export default generalSlice.reducer;
