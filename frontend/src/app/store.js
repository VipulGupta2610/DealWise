import { configureStore } from '@reduxjs/toolkit'
import comparisonReducer from './comparisonSlice'
import watchlistReducer from './watchlistSlice'

export const store = configureStore({
  reducer: {
    comparison: comparisonReducer,
    watchlist: watchlistReducer,
  },
})

