import { createSlice } from '@reduxjs/toolkit'
import { MOCK_PRODUCTS } from '../data/mockProducts'

const initialState = {
  currentView: 'home', // 'home' | 'search' | 'product' | 'deals' | 'dashboard' | 'admin' | 'about'
  activeProductId: 'iphone-16-pro',
  products: MOCK_PRODUCTS,
  searchQuery: '',
  selectedCategory: 'all',
  selectedBrand: 'all',
  maxPriceFilter: 250000,
  sortBy: 'lowest_price', // 'lowest_price' | 'popularity' | 'retailers' | 'recent'
  activeHistoryRange: '90d', // '30d' | '90d' | '180d' | '365d'
  selectedVariant: {
    storage: '128 GB',
    color: 'Natural Titanium',
  },
  customInputUrl: '',
  scanStatus: 'idle', // 'idle' | 'scanning' | 'complete'
  scanStepIndex: 0,
  scanSteps: [
    'Parsing exact product URL & India GS1 SKU...',
    'Checking live pricing across 6 verified retailers...',
    'Auditing 90-day MRP history for fake discount hikes...',
    'Computing net effective price after bank cards & coupons...'
  ]
}

export const comparisonSlice = createSlice({
  name: 'comparison',
  initialState,
  reducers: {
    navigateTo: (state, action) => {
      state.currentView = action.payload
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    openProductDetails: (state, action) => {
      state.activeProductId = action.payload
      state.currentView = 'product'
      const product = state.products[action.payload]
      if (product) {
        state.selectedVariant = {
          storage: product.variants?.storage?.[0] || 'Standard',
          color: product.variants?.colors?.[0]?.name || 'Standard',
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    executeSearch: (state, action) => {
      state.searchQuery = action.payload || state.searchQuery
      state.currentView = 'search'
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
    },
    setSelectedBrand: (state, action) => {
      state.selectedBrand = action.payload
    },
    setMaxPriceFilter: (state, action) => {
      state.maxPriceFilter = action.payload
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    setActiveHistoryRange: (state, action) => {
      state.activeHistoryRange = action.payload
    },
    setSelectedVariant: (state, action) => {
      state.selectedVariant = { ...state.selectedVariant, ...action.payload }
    },
    setCustomInputUrl: (state, action) => {
      state.customInputUrl = action.payload
    },
    startScanning: (state) => {
      state.scanStatus = 'scanning'
      state.scanStepIndex = 0
    },
    incrementScanStep: (state) => {
      if (state.scanStepIndex < state.scanSteps.length - 1) {
        state.scanStepIndex += 1
      }
    },
    finishScanning: (state, action) => {
      state.scanStatus = 'complete'
      if (action.payload && state.products[action.payload]) {
        state.activeProductId = action.payload
        state.currentView = 'product'
      }
    },
    resetScan: (state) => {
      state.scanStatus = 'idle'
      state.scanStepIndex = 0
    }
  }
})

export const {
  navigateTo,
  openProductDetails,
  setSearchQuery,
  executeSearch,
  setSelectedCategory,
  setSelectedBrand,
  setMaxPriceFilter,
  setSortBy,
  setActiveHistoryRange,
  setSelectedVariant,
  setCustomInputUrl,
  startScanning,
  incrementScanStep,
  finishScanning,
  resetScan
} = comparisonSlice.actions

export const selectCurrentView = (state) => state.comparison.currentView
export const selectActiveProduct = (state) => state.comparison.products[state.comparison.activeProductId] || state.comparison.products['iphone-16-pro']
export const selectAllProducts = (state) => state.comparison.products
export const selectSearchQuery = (state) => state.comparison.searchQuery
export const selectSelectedCategory = (state) => state.comparison.selectedCategory
export const selectSelectedBrand = (state) => state.comparison.selectedBrand
export const selectMaxPriceFilter = (state) => state.comparison.maxPriceFilter
export const selectSortBy = (state) => state.comparison.sortBy
export const selectActiveHistoryRange = (state) => state.comparison.activeHistoryRange
export const selectSelectedVariant = (state) => state.comparison.selectedVariant
export const selectScanStatus = (state) => state.comparison.scanStatus
export const selectScanStepIndex = (state) => state.comparison.scanStepIndex
export const selectScanSteps = (state) => state.comparison.scanSteps
export const selectCustomInputUrl = (state) => state.comparison.customInputUrl
export const selectActiveProductId = (state) => state.comparison.activeProductId

export default comparisonSlice.reducer
