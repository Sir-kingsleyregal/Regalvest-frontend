import { authFetch } from '@/actions';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchInCategory = createAsyncThunk(
    'category/fetchInCategory',
    async (token, { rejectWithValue }) => {
        try {
            const response = await authFetch('/investment/category/all');
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.message);
        }
    }
);

export const fetchInPlan = createAsyncThunk(
    'package/fetchInPlan',
    async (token, { rejectWithValue }) => {
        try {
            const response = await authFetch('/investment/package/all');
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.message);
        }
    }
);

const investmentSlice = createSlice({
    name: 'investment',
    initialState: {
        categories: [],
        plans: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchInCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchInCategory.fulfilled, (state, action) => {
                state.categories = action.payload.data.rows;
                state.loading = false;
            })
            .addCase(fetchInCategory.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            })
            .addCase(fetchInPlan.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchInPlan.fulfilled, (state, action) => {
                state.plans = action.payload.data.rows;
                state.loading = false;
            })
            .addCase(fetchInPlan.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            });
    },
});


export default investmentSlice.reducer;
