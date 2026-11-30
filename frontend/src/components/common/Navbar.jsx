import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { ShieldCheck, Share2, Bookmark, Sparkles } from 'lucide-react'
import {
  selectSavedAlerts,
  setWatchlistDrawerOpen,
  setAndroidShareSheetModalOpen,
} from '../../app/watchlistSlice'

export default function Navbar() {
  const dispatch = useDispatch()
  const savedAlerts = useSelector(selectSavedAlerts)

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 pt-3 pb-2 transition-all">
      <div className="max-w-6xl mx-auto">
        <nav className="surface-card-subtle rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 flex items-center justify-between gap-3 shadow-2xl border border-white/[0.08] relative overflow-hidden backdrop-blur-2xl">
          {/* Subtle top edge specular highlight */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 via-zinc-900 to-zinc-950 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              {/* Custom geometric logo icon */}
              <div className="relative">
                <svg
                  className="w-5 h-5 text-emerald-400 transform -rotate-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-zinc-900" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-sans-display font-extrabold text-base sm:text-lg tracking-tight text-white flex items-center">
                  Deal<span className="text-emerald-400">Wise</span>
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  IN
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 hidden md:block">
                Consumer-Advocate Engine
              </p>
            </div>
          </div>

          {/* Zero-Bias Status Pill (Central) */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium text-zinc-200">Zero-Bias Protocol</span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-400">0 Ads</span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-400">Honest Net Prices</span>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Android Share Sheet Guide Trigger */}
            <button
              onClick={() => dispatch(setAndroidShareSheetModalOpen(true))}
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.16] text-xs font-medium text-zinc-300 hover:text-white transition-all"
              title="Learn how Android Share-Sheet works"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-400 transition-transform group-hover:scale-110" strokeWidth={1.5} />
              <span className="hidden sm:inline">Android Share-Sheet</span>
              <span className="sm:hidden text-[11px]">Share-Sheet</span>
            </button>

            {/* Watchlist Slide-over Trigger */}
            <button
              onClick={() => dispatch(setWatchlistDrawerOpen(true))}
              className="relative group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/25 hover:border-emerald-500/40 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-all shadow-[0_0_15px_rgba(16,185,129,0.15)]"
            >
              <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Watchlist</span>
              <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-emerald-400 text-zinc-950 font-mono-numbers text-[11px] font-bold">
                {savedAlerts.length}
              </span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

