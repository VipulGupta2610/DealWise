import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Heart, Search, User, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { navigateTo, selectCurrentView } from '../../app/comparisonSlice'
import {
  selectWishlist,
  selectCurrentUser,
  selectIsAuthenticated,
  selectIsMobileMenuOpen,
  setMobileMenuOpen,
  setAuthModalOpen,
} from '../../app/watchlistSlice'
import { cn } from '../../utils/cn'

export default function Navbar() {
  const dispatch = useDispatch()
  const currentView = useSelector(selectCurrentView)
  const wishlist = useSelector(selectWishlist)
  const currentUser = useSelector(selectCurrentUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isMobileMenuOpen = useSelector(selectIsMobileMenuOpen)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { id: 'search', label: 'Compare' },
    { id: 'deals', label: 'Verified Deals' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'business', label: 'Business' },
  ]

  const handleNav = (view) => {
    dispatch(navigateTo(view))
    dispatch(setMobileMenuOpen(false))
  }

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 pointer-events-none"
      >
        <div
          className={cn(
            'max-w-7xl mx-auto pointer-events-auto rounded-full transition-all duration-300 px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between',
            scrolled
              ? 'glass-nav shadow-[0_12px_40px_-10px_rgba(11,11,15,0.12)]'
              : 'bg-white/75 backdrop-blur-xl border border-black/[0.06]'
          )}
        >
          {/* Left: Brand */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 group focus-ring cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#0B0B0F] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3L21 12L12 21L3 12L12 3Z" fill="#5046E5" />
                <circle cx="12" cy="12" r="3" fill="#10B981" />
              </svg>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-sans-display font-extrabold text-lg sm:text-xl tracking-tight text-[#0B0B0F]">
                DealWise
              </span>
              <span className="hidden xl:inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#059669] bg-[#059669]/10 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                Zero-Bias
              </span>
            </div>
          </button>

          {/* Center: Minimal Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = currentView === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={cn(
                    'relative px-4 py-2 text-sm font-semibold rounded-full transition-colors cursor-pointer',
                    isActive
                      ? 'text-[#0B0B0F]'
                      : 'text-[#525260] hover:text-[#0B0B0F]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-black/[0.06] -z-10"
                    />
                  )}
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right: Search, Watchlist, Account */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleNav('search')}
              aria-label="Search products"
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full text-[#4A4A58] hover:text-[#0B0B0F] hover:bg-black/[0.05] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <button
              onClick={() => handleNav('dashboard')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#0B0B0F] bg-black/[0.04] hover:bg-black/[0.08] border border-black/[0.06] transition-all cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 text-[#E11D48]" strokeWidth={2} />
              <span>Watchlist</span>
              <span className="font-mono-numbers text-xs px-1.5 py-0.5 rounded-full bg-white text-[#0B0B0F] border border-black/[0.06]">
                {wishlist.length}
              </span>
            </button>

            {isAuthenticated && currentUser ? (
              <button
                onClick={() => handleNav('dashboard')}
                className="hidden md:flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-[#0B0B0F] text-white text-xs font-semibold hover:bg-[#1E1E28] transition-colors cursor-pointer"
              >
                <span className="w-6 h-6 rounded-full bg-[#5046E5] flex items-center justify-center text-[11px] font-bold">
                  {currentUser.avatar}
                </span>
                <span>{currentUser.name.split(' ')[0]}</span>
              </button>
            ) : (
              <button
                onClick={() => dispatch(setAuthModalOpen(true))}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B0B0F] text-white text-xs sm:text-sm font-semibold hover:bg-[#1E1E28] transition-colors cursor-pointer"
              >
                <span>Sign In</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => dispatch(setMobileMenuOpen(!isMobileMenuOpen))}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-black/[0.05] text-[#0B0B0F] cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
            onClick={() => dispatch(setMobileMenuOpen(false))}
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="mt-20 mx-4 rounded-3xl bg-white border border-black/[0.08] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#787887]">
                  Navigation
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#059669]">
                  <ShieldCheck className="w-3.5 h-3.5" /> Zero-Bias Platform
                </span>
              </div>

              <div className="space-y-1">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'search', label: 'Compare Products' },
                  { id: 'deals', label: 'Verified Deals' },
                  { id: 'dashboard', label: `Watchlist (${wishlist.length})` },
                  { id: 'feedback', label: 'Feedback' },
                  { id: 'business', label: 'Business Inquiries' },
                  { id: 'admin', label: 'Admin Console' },
                  { id: 'about', label: 'Methodology' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={cn(
                      'w-full flex items-center justify-between px-4 py-3 rounded-2xl text-left text-base font-semibold transition-colors cursor-pointer',
                      currentView === item.id
                        ? 'bg-[#0B0B0F] text-white'
                        : 'text-[#0B0B0F] hover:bg-[#F7F6F2]'
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-black/[0.06]">
                {isAuthenticated && currentUser ? (
                  <button
                    onClick={() => handleNav('dashboard')}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#F7F6F2] text-[#0B0B0F] font-semibold cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#5046E5] text-white flex items-center justify-center text-xs font-bold">
                      {currentUser.avatar}
                    </span>
                    <div className="text-left">
                      <div className="text-sm font-bold">{currentUser.name}</div>
                      <div className="text-xs text-[#787887]">{currentUser.email}</div>
                    </div>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      dispatch(setMobileMenuOpen(false))
                      dispatch(setAuthModalOpen(true))
                    }}
                    className="w-full py-3 rounded-2xl bg-[#0B0B0F] text-white font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    <span>Sign In / Demo Account</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
