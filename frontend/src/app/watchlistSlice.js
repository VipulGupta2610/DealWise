import { createSlice } from '@reduxjs/toolkit'

const initialSavedAlerts = [
  {
    id: 'alert-1',
    productId: 'iphone-16-pro',
    productTitle: 'Apple iPhone 16 Pro (128 GB) — Natural Titanium',
    targetPrice: 108000,
    currentLowest: 112900,
    store: 'Croma',
    activeChannel: 'WhatsApp + Push Notification',
    createdAt: 'Today, 2:15 PM',
    status: 'Tracking active (₹4,900 drop needed)',
  },
  {
    id: 'alert-2',
    productId: 'sony-wh1000xm5',
    productTitle: 'Sony WH-1000XM5 Wireless Headphones',
    targetPrice: 24990,
    currentLowest: 26990,
    store: 'Headphone Zone',
    activeChannel: 'Email + WhatsApp',
    createdAt: 'Yesterday, 6:40 PM',
    status: 'Tracking active (₹2,000 drop needed)',
  },
]

const initialState = {
  wishlist: ['iphone-16-pro', 'macbook-air-m3', 'sony-wh1000xm5'],
  savedAlerts: initialSavedAlerts,
  currentUser: {
    id: 'usr_demo',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@dealwise.in',
    avatar: 'AS',
    membership: 'Early Adopter',
    joined: 'November 2024',
    alertsCount: 2,
    trackedSaves: 24500,
  },
  isAuthenticated: true,
  isAuthModalOpen: false,
  isAlertModalOpen: false,
  alertModalProduct: null,
  isShareModalOpen: false,
  isMobileMenuOpen: false,
  toast: {
    visible: false,
    message: '',
    type: 'success', // 'success' | 'alert' | 'info'
  },
}

export const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const productId = action.payload
      if (state.wishlist.includes(productId)) {
        state.wishlist = state.wishlist.filter((id) => id !== productId)
      } else {
        state.wishlist.push(productId)
      }
    },
    addAlert: (state, action) => {
      const existing = state.savedAlerts.find((a) => a.productId === action.payload.productId)
      if (existing) {
        existing.targetPrice = action.payload.targetPrice
        existing.createdAt = 'Updated just now'
      } else {
        state.savedAlerts.unshift({
          id: `alert-${Date.now()}`,
          ...action.payload,
          createdAt: 'Just now',
          status: 'Tracking active',
        })
      }
    },
    removeAlert: (state, action) => {
      state.savedAlerts = state.savedAlerts.filter((a) => a.id !== action.payload)
    },
    openAlertModal: (state, action) => {
      state.alertModalProduct = action.payload
      state.isAlertModalOpen = true
    },
    closeAlertModal: (state) => {
      state.isAlertModalOpen = false
      state.alertModalProduct = null
    },
    setAuthModalOpen: (state, action) => {
      state.isAuthModalOpen = action.payload
    },
    setShareModalOpen: (state, action) => {
      state.isShareModalOpen = action.payload
    },
    setMobileMenuOpen: (state, action) => {
      state.isMobileMenuOpen = action.payload
    },
    loginDemoUser: (state) => {
      state.isAuthenticated = true
      state.currentUser = {
        id: 'usr_demo',
        name: 'Arjun Sharma',
        email: 'arjun.sharma@dealwise.in',
        avatar: 'AS',
        membership: 'Early Adopter',
        joined: 'November 2024',
        alertsCount: state.savedAlerts.length,
        trackedSaves: 24500,
      }
    },
    logoutUser: (state) => {
      state.isAuthenticated = false
      state.currentUser = null
    },
    showToast: (state, action) => {
      state.toast = {
        visible: true,
        message: action.payload.message,
        type: action.payload.type || 'success',
      }
    },
    hideToast: (state) => {
      state.toast.visible = false
    },
  },
})

export const {
  toggleWishlist,
  addAlert,
  removeAlert,
  openAlertModal,
  closeAlertModal,
  setAuthModalOpen,
  setShareModalOpen,
  setMobileMenuOpen,
  loginDemoUser,
  logoutUser,
  showToast,
  hideToast,
} = watchlistSlice.actions

export const selectWishlist = (state) => state.watchlist.wishlist
export const selectSavedAlerts = (state) => state.watchlist.savedAlerts
export const selectCurrentUser = (state) => state.watchlist.currentUser
export const selectIsAuthenticated = (state) => state.watchlist.isAuthenticated
export const selectIsAuthModalOpen = (state) => state.watchlist.isAuthModalOpen
export const selectIsAlertModalOpen = (state) => state.watchlist.isAlertModalOpen
export const selectAlertModalProduct = (state) => state.watchlist.alertModalProduct
export const selectIsShareModalOpen = (state) => state.watchlist.isShareModalOpen
export const selectIsMobileMenuOpen = (state) => state.watchlist.isMobileMenuOpen
export const selectToast = (state) => state.watchlist.toast

export default watchlistSlice.reducer
