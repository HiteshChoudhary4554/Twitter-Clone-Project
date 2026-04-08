import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  usernameData : null,
};

export const usernameSlice = createSlice({
  name: "username",
  initialState,
  reducers: {
    importUsername: (state, action) => {
        state.usernameData = action.payload;
    },  
    clearUsername: (state) => { 
        state.usernameData = null;
    },  
  },
});

export const { importUsername, clearUsername } = usernameSlice.actions;

export default usernameSlice.reducer;   