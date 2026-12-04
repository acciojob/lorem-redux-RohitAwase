import createSlice from "@reduxjs/toolkit";

const fetchDataSlice = createSlice({

  name: "fetchData",

  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  
  reducers: {
    fetchDataStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDataSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },
    fetchDataError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchDataStart, fetchDataSuccess, fetchDataError } =
  fetchDataSlice.actions;
export default fetchDataSlice.reducer;
