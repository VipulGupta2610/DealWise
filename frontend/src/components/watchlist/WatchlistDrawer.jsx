import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ArrowRight, Bell, BookmarkCheck, ExternalLink, ShieldCheck } from 'lucide-react'
import {
  selectSavedAlerts,
  selectIsWatchlistDrawerOpen,
  setWatchlistDrawerOpen,
  removeAlert,
  showToast,
} from '../../app/watchlistSlice'
import { selectProduct } from '../../app/comparisonSlice'

export default function WatchlistDrawer() {
  const dispatch = useDispatch()
  const savedAlerts = useSelector(selectSavedAlerts)
  const isOpen = useSelector(selectIsWatchlistDrawerOpen)

  const handleSelectProduct = (productId) => {
    dispatch(selectProduct(productId))
    dispatch(setWatchlistDrawerOpen(false))
    dispatch(
      showToast({
        message: 'Switched active product comparison view',
        type: 'info',
      })
    )
  }

  const handleRemove = (id, title) => {
    dispatch(removeAlert(id))
    dispatch(
      showToast({
        message: `Removed alert for ${title}`,
        type: 'info',
      })
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(setWatchlistDrawerOpen(false))}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative w-full max-w-md bg-[#0e0f13] border-l border-white/10 h-full flex flex-col z-10 shadow-2xl p-5 sm:p-6 overflow-y-auto scrollbar-none"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <BookmarkCheck className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Your Price Watchlist</h3>
                  <p className="text-xs text-zinc-400">
                    {savedAlerts.length} active price alerts
                  </p>
                </div>
              </div>

              <button
                onClick={() => dispatch(setWatchlistDrawerOpen(false))}
                className="p-1.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of Alerts */}
            {savedAlerts.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-zinc-500">
                <Bell className="w-10 h-10 mb-3 opacity-40 text-emerald-400" />
                <p className="font-semibold text-zinc-300 text-sm">No price alerts yet</p>
                <p className="text-xs text-zinc-500 mt-1">
                  Adjust the target price slider on any product card to track future drops.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5 flex-1">
                {savedAlerts.map((alert) => {
                  const deltaToTarget = alert.currentLowest - alert.targetPrice
                  return (
                    <div
                      key={alert.id}
                      className="surface-card rounded-2xl p-4 border border-white/[0.07] bg-[#14151b] hover:border-white/15 transition-all group"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h4
                          onClick={() => handleSelectProduct(alert.productId)}
                          className="font-bold text-xs sm:text-sm text-zinc-100 hover:text-emerald-400 cursor-pointer line-clamp-2 transition-colors"
                        >
                          {alert.productTitle}
                        </h4>

                        <button
                          onClick={() => handleRemove(alert.id, alert.productTitle)}
                          className="p-1 text-zinc-500 hover:text-rose-400 transition-colors shrink-0"
                          title="Remove alert"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Prices */}
                      <div className="bg-black/30 rounded-xl p-3 border border-white/5 space-y-1.5 mb-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-zinc-400">Current Lowest:</span>
                          <span className="font-mono-numbers font-bold text-zinc-200">
                            ₹{alert.currentLowest.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-emerald-400 font-medium">Your Target Alert:</span>
                          <span className="font-mono-numbers font-extrabold text-emerald-400">
                            ₹{alert.targetPrice.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 border-t border-white/5">
                          <span>Gap to target:</span>
                          <span className="font-mono-numbers">
                            {deltaToTarget > 0
                              ? `₹${deltaToTarget.toLocaleString('en-IN')} drop needed`
                              : 'TARGET REACHED!'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] text-zinc-500 font-mono-numbers">
                          {alert.createdAt} • {alert.activeChannel}
                        </span>

                        <button
                          onClick={() => handleSelectProduct(alert.productId)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                        >
                          <span>Audit Now</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Drawer Footer Trust Banner */}
            <div className="pt-4 border-t border-white/[0.08] mt-4">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-[11px] text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  No email spam or selling data. WhatsApp alerts are sent through verified Meta API.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

