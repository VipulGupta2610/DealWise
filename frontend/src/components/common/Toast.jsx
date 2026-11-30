import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react'
import { selectToast, hideToast } from '../../app/watchlistSlice'

export default function Toast() {
  const dispatch = useDispatch()
  const toast = useSelector(selectToast)

  useEffect(() => {
    if (!toast.visible) return
    const timer = setTimeout(() => dispatch(hideToast()), 3200)
    return () => clearTimeout(timer)
  }, [toast.visible, toast.message, dispatch])

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />,
    alert: <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" />,
    info: <Info className="w-4 h-4 text-[#A29BFE] shrink-0" />,
  }

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] pointer-events-none px-4 w-full max-w-md flex justify-center">
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="pointer-events-auto bg-[#0B0B0F] text-white px-4 py-3 rounded-full shadow-2xl border border-white/10 flex items-center gap-3 text-sm font-medium"
          >
            {icons[toast.type] || icons.success}
            <span className="truncate">{toast.message}</span>
            <button
              onClick={() => dispatch(hideToast())}
              aria-label="Close notification"
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
