import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Bell, Heart, Settings, Trash2, LogOut, User, ArrowRight } from 'lucide-react'
import { selectAllProducts, openProductDetails, navigateTo } from '../../app/comparisonSlice'
import {
  selectCurrentUser,
  selectIsAuthenticated,
  selectWishlist,
  selectSavedAlerts,
  removeAlert,
  setAuthModalOpen,
  logoutUser,
  showToast,
} from '../../app/watchlistSlice'
import ProductCard from '../common/ProductCard'
import { cn } from '../../utils/cn'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

export default function UserDashboard() {
  const dispatch = useDispatch()
  const allProducts = useSelector(selectAllProducts)
  const currentUser = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const wishlist = useSelector(selectWishlist)
  const savedAlerts = useSelector(selectSavedAlerts)

  const [activeTab, setActiveTab] = useState('alerts')
  const [emailDigest, setEmailDigest] = useState(true)

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="pt-32 pb-24 px-4 min-h-screen bg-[#F7F6F2] flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 sm:p-12 max-w-md w-full text-center border border-black/[0.08] shadow-xl space-y-5">
          <div className="w-14 h-14 rounded-full bg-[#F7F6F2] mx-auto flex items-center justify-center text-[#0B0B0F]">
            <User className="w-6 h-6" />
          </div>
          <h1 className="font-sans-display text-2xl font-extrabold text-[#0B0B0F]">
            Sign in to view your Watchlist
          </h1>
          <p className="text-sm text-[#4A4A58]">
            Manage target price alerts, saved products, and notification preferences.
          </p>
          <button
            onClick={() => dispatch(setAuthModalOpen(true))}
            className="btn-primary w-full py-3.5 text-sm cursor-pointer"
          >
            Sign In / Demo Account
          </button>
        </div>
      </div>
    )
  }

  const wishlistProducts = wishlist.map((id) => allProducts[id]).filter(Boolean)

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* User Profile Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#0B0B0F] text-white flex items-center justify-center font-sans-display font-extrabold text-lg shrink-0">
              {currentUser.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="font-sans-display text-2xl font-extrabold text-[#0B0B0F]">
                  {currentUser.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-[#5046E5]/10 text-[#5046E5] text-[11px] font-bold">
                  {currentUser.membership}
                </span>
              </div>
              <p className="text-sm text-[#787887]">{currentUser.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 pt-4 sm:pt-0 border-t sm:border-t-0 border-black/[0.06]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#787887]">
                Active Alerts
              </div>
              <div className="font-mono-numbers text-xl font-extrabold text-[#0B0B0F]">
                {savedAlerts.length}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#787887]">
                Est. Savings
              </div>
              <div className="font-mono-numbers text-xl font-extrabold text-[#059669]">
                {formatINR(currentUser.trackedSaves)}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'alerts', label: `Price Alerts (${savedAlerts.length})`, icon: Bell },
            { id: 'watchlist', label: `Watchlist (${wishlistProducts.length})`, icon: Heart },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer',
                  activeTab === tab.id
                    ? 'bg-[#0B0B0F] text-white'
                    : 'bg-white text-[#4A4A58] border border-black/[0.08] hover:border-black/20'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tab 1: Alerts */}
        {activeTab === 'alerts' && (
          <div className="space-y-3">
            {savedAlerts.length > 0 ? (
              savedAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#059669]">
                      <span className="pulse-dot" />
                      <span>{alert.status}</span>
                    </div>
                    <button
                      onClick={() => dispatch(openProductDetails(alert.productId))}
                      className="font-sans-display font-bold text-base sm:text-lg text-[#0B0B0F] hover:text-[#5046E5] text-left cursor-pointer"
                    >
                      {alert.productTitle}
                    </button>
                    <div className="text-xs text-[#787887]">
                      {alert.activeChannel} • {alert.createdAt}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-black/[0.06]">
                    <div>
                      <div className="text-[11px] font-semibold text-[#787887]">Target</div>
                      <div className="font-mono-numbers text-lg font-extrabold text-[#5046E5]">
                        {formatINR(alert.targetPrice)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-[#787887]">Current</div>
                      <div className="font-mono-numbers text-lg font-bold text-[#0B0B0F]">
                        {formatINR(alert.currentLowest)}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        dispatch(removeAlert(alert.id))
                        dispatch(showToast({ message: 'Price alert removed', type: 'info' }))
                      }}
                      aria-label="Remove alert"
                      className="p-2.5 rounded-full bg-[#F7F6F2] hover:bg-[#E11D48]/10 text-[#787887] hover:text-[#E11D48] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-3xl p-10 text-center border border-black/[0.08] space-y-3">
                <p className="text-sm text-[#4A4A58]">No active price alerts yet.</p>
                <button
                  onClick={() => dispatch(navigateTo('search'))}
                  className="btn-primary px-6 py-2.5 text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Browse Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Watchlist */}
        {activeTab === 'watchlist' && (
          <div>
            {wishlistProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistProducts.map((p, idx) => (
                  <ProductCard key={p.id} product={p} index={idx} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-10 text-center border border-black/[0.08] space-y-3">
                <p className="text-sm text-[#4A4A58]">Your watchlist is empty.</p>
                <button
                  onClick={() => dispatch(navigateTo('search'))}
                  className="btn-primary px-6 py-2.5 text-sm cursor-pointer"
                >
                  Explore Products
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Settings */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] space-y-6 max-w-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm text-[#0B0B0F]">Weekly Price Digest</div>
                <div className="text-xs text-[#787887]">
                  Receive verified historic-low drops every Sunday morning.
                </div>
              </div>
              <button
                onClick={() => setEmailDigest(!emailDigest)}
                className={cn(
                  'w-12 h-7 rounded-full transition-colors p-1 cursor-pointer',
                  emailDigest ? 'bg-[#059669]' : 'bg-black/15'
                )}
              >
                <div
                  className={cn(
                    'w-5 h-5 rounded-full bg-white transition-transform',
                    emailDigest ? 'translate-x-5' : 'translate-x-0'
                  )}
                />
              </button>
            </div>

            <div className="pt-5 border-t border-black/[0.06]">
              <button
                onClick={() => {
                  dispatch(logoutUser())
                  dispatch(showToast({ message: 'Signed out of demo account', type: 'info' }))
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E11D48]/10 text-[#E11D48] text-sm font-semibold hover:bg-[#E11D48]/15 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
