import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles } from 'lucide-react'
import {
  selectIsAuthModalOpen,
  setAuthModalOpen,
  loginDemoUser,
  showToast,
} from '../../app/watchlistSlice'
import { cn } from '../../utils/cn'

export default function AuthModal() {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectIsAuthModalOpen)
  const [tab, setTab] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleClose = () => dispatch(setAuthModalOpen(false))

  const handleDemo = () => {
    dispatch(loginDemoUser())
    handleClose()
    dispatch(showToast({ message: 'Signed in as Arjun Sharma (Demo)', type: 'success' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleDemo()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-black/[0.08] shadow-2xl relative"
          >
            <button
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F6F2] hover:bg-[#EFECE6] flex items-center justify-center text-[#0B0B0F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="font-sans-display text-2xl font-extrabold text-[#0B0B0F]">
              {tab === 'signin' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-sm text-[#787887] mt-1">
              Sync your price alerts and watchlist across devices.
            </p>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#F7F6F2] border border-black/[0.06] my-6">
              {[
                { id: 'signin', label: 'Sign In' },
                { id: 'signup', label: 'Create Account' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'py-2 rounded-full text-xs font-bold transition-all cursor-pointer',
                    tab === t.id ? 'bg-[#0B0B0F] text-white' : 'text-[#4A4A58]'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {tab === 'signup' && (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
                />
              )}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
              />
              <button type="submit" className="btn-primary w-full py-3.5 text-sm cursor-pointer">
                {tab === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/[0.08]" />
              </div>
              <span className="relative bg-white px-3 text-xs font-semibold text-[#787887]">or</span>
            </div>

            <button
              type="button"
              onClick={handleDemo}
              className="w-full py-3 rounded-full bg-[#5046E5]/10 hover:bg-[#5046E5]/15 text-[#5046E5] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Instant Demo Login (Arjun Sharma)</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
