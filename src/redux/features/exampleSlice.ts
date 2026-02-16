// exampleSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ExampleState {
  count: number;
}

const initialState: ExampleState = {
  count: 0,
};

export const exampleSlice = createSlice({
  name: 'example',
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    setCount: (state, action: PayloadAction<number>) => {
      state.count = action.payload;
    },
  },
});

// export const { increment, decrement, setCount } = exampleSlice.actions;
// export default exampleSlice.reducer;


// // src/redux/features/exampleSlice.ts
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { fetchExampleList } from "@/axios/services/exampleService";

// export const getExampleList = createAsyncThunk(
//   "example/fetchAll",
//   async (_, thunkAPI) => {
//     try {
//       const data = await fetchExampleList();
//       return data;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// // Define initialState, slice, reducers, etc.

