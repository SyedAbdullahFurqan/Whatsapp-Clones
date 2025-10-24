import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './Slice/Action.jsx'
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})