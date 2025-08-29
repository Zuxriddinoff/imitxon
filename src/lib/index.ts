import { configureStore } from '@reduxjs/toolkit'
import  updateSlice  from './Features/StudentSlice'

export const store = configureStore({
  reducer:{
    updateSlice
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch