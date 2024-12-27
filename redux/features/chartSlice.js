import { authFetch } from '@/actions';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPercentageChart = createAsyncThunk(
    'wallet/fetchPercentageChart',
    async (token, { rejectWithValue }) => {
        try {
            const response = await authFetch('/analytics/percentage', 'GET', null, token);
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.message);
        }
    }
);

export const fetchOverviewChart = createAsyncThunk(
    'wallet/fetchOverviewChart',
    async (token, { rejectWithValue }) => {
        try {
            const response = await authFetch('/analytics/overview', 'GET', null, token);
            return response;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.message);
        }
    }
);

const chartSlice = createSlice({
    name: 'chart',
    initialState: {
        percentage: null,
        overview: null,
        loading: null,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPercentageChart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPercentageChart.fulfilled, (state, action) => {
                state.percentage = action.payload.data;
                state.loading = false;
            })
            .addCase(fetchPercentageChart.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            });

            builder
                .addCase(fetchOverviewChart.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(fetchOverviewChart.fulfilled, (state, action) => {
                    state.overview = action.payload.data;
                    state.loading = false;
                })
                .addCase(fetchOverviewChart.rejected, (state, action) => {
                    state.error = action.payload;
                    state.loading = false;
                });
    },
});

export default chartSlice.reducer;
