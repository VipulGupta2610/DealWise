import { createSlice } from '@reduxjs/toolkit'
import { MOCK_PRODUCTS } from '../data/mockProducts'

const initialState = {
  activeProductId: 'iphone-16',
  products: MOCK_PRODUCTS,
  customInputUrl: '',
  scanStatus: 'idle', // 'idle' | 'scanning' | 'complete'
  scanStepIndex: 0,
  scanSteps: [
    'Resolving exact variant & India SKU...',
    'Checking live pricing across 6 Indian stores...',
    'Auditing 90-day MRP history for fake discount markups...',
    'Computing net effective price after bank cards & coupons...'
  ]
}

export const comparisonSlice = createSlice({
  name: 'comparison',
  initialState,
  reducers: {
    selectProduct: (state, action) => {
      state.activeProductId = action.payload
      state.scanStatus = 'idle'
      state.scanStepIndex = 0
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
      }
    },
    resetScan: (state) => {
      state.scanStatus = 'idle'
      state.scanStepIndex = 0
    }
  }
})

export const {
  selectProduct,
  setCustomInputUrl,
  startScanning,
  incrementScanStep,
  finishScanning,
  resetScan
} = comparisonSlice.actions

export const selectActiveProduct = (state) => state.comparison.products[state.comparison.activeProductId]
export const selectAllProducts = (state) => state.comparison.products
export const selectScanStatus = (state) => state.comparison.scanStatus
export const selectScanStepIndex = (state) => state.comparison.scanStepIndex
export const selectScanSteps = (state) => state.comparison.scanSteps
export const selectCustomInputUrl = (state) => state.comparison.customInputUrl
export const selectActiveProductId = (state) => state.comparison.activeProductId

export default comparisonSlice.reducer

