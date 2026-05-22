import { createSlice } from '@reduxjs/toolkit';

const caseSlice = createSlice({
  name: 'cases',
  initialState: { cases: [], currentCase: null, stats: null, loading: false, error: null },
  reducers: {
    setCases: (state, action) => { state.cases = action.payload; },
    setCurrentCase: (state, action) => { state.currentCase = action.payload; },
    setCaseStats: (state, action) => { state.stats = action.payload; },
    setCaseLoading: (state, action) => { state.loading = action.payload; },
    setCaseError: (state, action) => { state.error = action.payload; },
  },
});

export const { setCases, setCurrentCase, setCaseStats, setCaseLoading, setCaseError } = caseSlice.actions;
export default caseSlice.reducer;
