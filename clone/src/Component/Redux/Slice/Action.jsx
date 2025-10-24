import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

const initialState = {
 
task:[]
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
  Todolist: (state, action) => {

  state.task= action.payload;
    },

  },
})
export const { Todolist} = counterSlice.actions

export default counterSlice.reducer;

