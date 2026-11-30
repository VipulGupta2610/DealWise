import { configureStore } from '@reduxjs/toolkit'
import comparisonReducer from './comparisonSlice'
import watchlistReducer from './watchlistSlice'
import supportReducer from './supportSlice'

export const store = configureStore({
  reducer: {
    comparison: comparisonReducer,
    watchlist: watchlistReducer,
    support: supportReducer,
  },
})
