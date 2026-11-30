import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react'
import { selectToast, hideToast } from '../../app/watchlistSlice'

export default function Toast() {
  const dispatch = useDispatch()
  const toast = useSelector(selectToast)

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        dispatch(hideToast())
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [toast.visible, dispatch])

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="fixed bottom-6 right-6 z-50 max-w-md w-[calc(100vw-3rem)] pointer-events-auto"
        >
          <div className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-3 shadow-2xl border border-white/10 bg-[#111216]/95 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              {toast.type === 'alert' ? (
                <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-[#F43F5E] shrink-0">
                  <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
                </div>
              ) : toast.type === 'info' ? (
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-[#F59E0B] shrink-0">
                  <Info className="w-5 h-5" strokeWidth={1.5} />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-[#10B981] shrink-0">
                  <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
                </div>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {toast.type === 'alert' ? 'Warning' : toast.type === 'info' ? 'Update' : 'Success'}
                </p>
                <p className="text-sm font-medium text-zinc-100">{toast.message}</p>
              </div>
            </div>
            <button
              onClick={() => dispatch(hideToast())}
              className="p-1 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-colors shrink-0"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

