import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formData: {
    hcpName: "",
    interactionType: "",
    topics: "",
    sentiment: "",
  },
  chatText: "",
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,
  reducers: {
    updateForm(state, action) {
      state.formData = { ...state.formData, ...action.payload };
    },
    updateChat(state, action) {
      state.chatText = action.payload;
    },
  },
});

export const { updateForm, updateChat } = interactionSlice.actions;
export default interactionSlice.reducer;
