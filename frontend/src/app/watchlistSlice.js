import { createSlice } from '@reduxjs/toolkit'

const initialSavedAlerts = [
  {
    id: 'alert-1',
    productId: 'iphone-16',
    productTitle: 'Apple iPhone 16 (128 GB) — Ultramarine',
    targetPrice: 68000,
    currentLowest: 70900,
    store: 'Croma',
    activeChannel: 'WhatsApp + Push',
    createdAt: 'Today, 2:15 PM',
    status: 'Tracking active'
  },
  {
    id: 'alert-2',
    productId: 'sony-xm5',
    productTitle: 'Sony WH-1000XM5 Wireless ANC Headphones',
    targetPrice: 24990,
    currentLowest: 27490,
    store: 'Headphone Zone',
    activeChannel: 'Push Notification',
    createdAt: 'Yesterday',
    status: 'Fake Sale Spike Detected'
  }
]

const initialState = {
  savedAlerts: initialSavedAlerts,
  targetPriceSlider: 69990,
  isShareModalOpen: false,
  isAndroidShareSheetModalOpen: false,
  isWatchlistDrawerOpen: false,
  toast: {
    visible: false,
    message: '',
    type: 'success' // 'success' | 'alert' | 'info'
  }
}

export const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    addAlert: (state, action) => {
      // Check if already in watchlist
      const existing = state.savedAlerts.find(a => a.productId === action.payload.productId)
      if (existing) {
        existing.targetPrice = action.payload.targetPrice
        existing.createdAt = 'Updated just now'
      } else {
        state.savedAlerts.unshift({
          id: `alert-${Date.now()}`,
          ...action.payload,
          createdAt: 'Just now',
          status: 'Tracking active'
        })
      }
    },
    removeAlert: (state, action) => {
      state.savedAlerts = state.savedAlerts.filter(a => a.id !== action.payload)
    },
    setTargetPriceSlider: (state, action) => {
      state.targetPriceSlider = action.payload
    },
    setShareModalOpen: (state, action) => {
      state.isShareModalOpen = action.payload
    },
    setAndroidShareSheetModalOpen: (state, action) => {
      state.isAndroidShareSheetModalOpen = action.payload
    },
    setWatchlistDrawerOpen: (state, action) => {
      state.isWatchlistDrawerOpen = action.payload
    },
    showToast: (state, action) => {
      state.toast = {
        visible: true,
        message: action.payload.message,
        type: action.payload.type || 'success'
      }
    },
    hideToast: (state) => {
      state.toast.visible = false
    }
  }
})

export const {
  addAlert,
  removeAlert,
  setTargetPriceSlider,
  setShareModalOpen,
  setAndroidShareSheetModalOpen,
  setWatchlistDrawerOpen,
  showToast,
  hideToast
} = watchlistSlice.actions

export const selectSavedAlerts = (state) => state.watchlist.savedAlerts
export const selectTargetPriceSlider = (state) => state.watchlist.targetPriceSlider
export const selectIsShareModalOpen = (state) => state.watchlist.isShareModalOpen
export const selectIsAndroidShareSheetModalOpen = (state) => state.watchlist.isAndroidShareSheetModalOpen
export const selectIsWatchlistDrawerOpen = (state) => state.watchlist.isWatchlistDrawerOpen
export const selectToast = (state) => state.watchlist.toast

export default watchlistSlice.reducer

