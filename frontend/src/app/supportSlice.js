import { createSlice } from '@reduxjs/toolkit'

const initialFeedback = [
  {
    id: 'fb-101',
    name: 'Rohan Mehta',
    email: 'rohan.m@gmail.com',
    category: 'Fake-Sale Detection',
    rating: 5,
    message: 'Saved me ₹5,000 on Sony WH-1000XM5 — spotted the inflated ₹34,990 MRP on Amazon right before checkout.',
    createdAt: '2 hours ago',
    status: 'Reviewed',
  },
  {
    id: 'fb-102',
    name: 'Ananya Iyer',
    email: 'ananya.iyer@outlook.com',
    category: 'Missing Retailer',
    rating: 4,
    message: 'Would love to see Tata Neu / Croma instant EMI breakdowns for MacBook Air M3 16GB variants.',
    createdAt: 'Yesterday',
    status: 'New',
  },
  {
    id: 'fb-103',
    name: 'Vikramjit Singh',
    email: '',
    category: 'UI / UX',
    rating: 5,
    message: 'The 90-day chart and zero-commission badge make it super easy to trust the lowest price.',
    createdAt: '3 days ago',
    status: 'Resolved',
  },
]

const initialBusinessQueries = [
  {
    id: 'DW-BIZ-8421',
    company: 'AudioTech India Direct',
    contactName: 'Karan Kapoor',
    email: 'karan@audiotech.in',
    inquiryType: 'Zero-Commission Listing',
    message: 'We are an authorized Sennheiser & Sony distributor in India and want to connect our live MRP & stock feed.',
    autoReplySent: true,
    createdAt: 'Today, 11:20 AM',
    status: 'Pending',
  },
  {
    id: 'DW-BIZ-8390',
    company: 'FinCard Rewards',
    contactName: 'Neha Verma',
    email: 'neha@fincard.co.in',
    inquiryType: 'Price Intelligence API',
    message: 'Interested in licensing your 90-day Indian electronics price index for our credit card rewards portal.',
    autoReplySent: true,
    createdAt: '2 days ago',
    status: 'Replied',
  },
]

const initialSkuQueue = [
  {
    id: 'sku-1',
    productTitle: 'Apple AirPods Pro (2nd Gen, USB-C) — MTJV3HN/A',
    retailer: 'Flipkart',
    reportedIssue: 'MRP hiked from ₹24,900 to ₹26,900 before Big Savings Day',
    confidence: 94,
    status: 'Pending',
  },
  {
    id: 'sku-2',
    productTitle: 'Samsung Galaxy Tab S9 FE (128GB Wi-Fi)',
    retailer: 'Amazon.in',
    reportedIssue: 'Duplicate variant mapping detected with 5G SKU',
    confidence: 89,
    status: 'Pending',
  },
  {
    id: 'sku-3',
    productTitle: 'LG C4 55-inch 4K OLED evo TV',
    retailer: 'Reliance Digital',
    reportedIssue: 'New HDFC ₹12,000 instant cashback offer ready for verification',
    confidence: 97,
    status: 'Approved',
  },
]

const initialState = {
  feedbackList: initialFeedback,
  businessQueries: initialBusinessQueries,
  skuQueue: initialSkuQueue,
}

export const supportSlice = createSlice({
  name: 'support',
  initialState,
  reducers: {
    submitFeedback: (state, action) => {
      state.feedbackList.unshift({
        id: `fb-${Date.now().toString().slice(-4)}`,
        createdAt: 'Just now',
        status: 'New',
        ...action.payload,
      })
    },
    updateFeedbackStatus: (state, action) => {
      const item = state.feedbackList.find((f) => f.id === action.payload.id)
      if (item) item.status = action.payload.status
    },
    submitBusinessQuery: (state, action) => {
      state.businessQueries.unshift({
        id: action.payload.id || `DW-BIZ-${Math.floor(1000 + Math.random() * 9000)}`,
        autoReplySent: true,
        createdAt: 'Just now',
        status: 'Pending',
        ...action.payload,
      })
    },
    updateBusinessQueryStatus: (state, action) => {
      const item = state.businessQueries.find((q) => q.id === action.payload.id)
      if (item) item.status = action.payload.status
    },
    updateSkuQueueStatus: (state, action) => {
      const item = state.skuQueue.find((s) => s.id === action.payload.id)
      if (item) item.status = action.payload.status
    },
  },
})

export const {
  submitFeedback,
  updateFeedbackStatus,
  submitBusinessQuery,
  updateBusinessQueryStatus,
  updateSkuQueueStatus,
} = supportSlice.actions

export const selectFeedbackList = (state) => state.support.feedbackList
export const selectBusinessQueries = (state) => state.support.businessQueries
export const selectSkuQueue = (state) => state.support.skuQueue

export default supportSlice.reducer

