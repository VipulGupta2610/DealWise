import { useSelector } from 'react-redux'
import { selectActiveProduct } from './app/comparisonSlice'
import Navbar from './components/common/Navbar'
import Toast from './components/common/Toast'
import HeroCommandBar from './components/hero/HeroCommandBar'
import FakeSaleVerdictCard from './components/verdict/FakeSaleVerdictCard'
import EffectivePriceMatrix from './components/stores/EffectivePriceMatrix'
import RetentionActionBar from './components/viral/RetentionActionBar'
import StoryShareModal from './components/viral/StoryShareModal'
import AndroidShareSheetModal from './components/viral/AndroidShareSheetModal'
import WatchlistDrawer from './components/watchlist/WatchlistDrawer'
import { ShieldCheck, Lock, Sparkles, Heart } from 'lucide-react'

export default function App() {
  const activeProduct = useSelector(selectActiveProduct)

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/25 selection:text-emerald-300 relative overflow-x-hidden">
      {/* Background ambient lighting halos */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-emerald-500/[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="fixed top-1/3 right-1/4 w-96 h-96 bg-rose-500/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-10 left-1/3 w-[500px] h-[500px] bg-emerald-500/[0.02] rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Glass Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {/* Hero Command Bar & Demo Pills */}
        <HeroCommandBar />

        {/* Dynamic Product Audit Sections */}
        {activeProduct && (
          <>
            {/* Fake Sale Verdict Card & 90-Day Chart */}
            <FakeSaleVerdictCard product={activeProduct} />

            {/* Effective Price Comparison Matrix */}
            <EffectivePriceMatrix product={activeProduct} />

            {/* Retention & Viral Loop (Target Slider & Story Card) */}
            <RetentionActionBar product={activeProduct} />
          </>
        )}
      </main>

      {/* Consumer-Advocate Ethical Manifesto Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0c0d10] py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-zinc-300">
                DealWise Consumer Protocol • India
              </p>
              <p className="text-[11px] text-zinc-500">
                0 Sponsored Results • 0 Ads • Zero-Bias Ranked
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-zinc-400">
            <span>Auditing: Amazon.in</span>
            <span>•</span>
            <span>Flipkart</span>
            <span>•</span>
            <span>Croma</span>
            <span>•</span>
            <span>Myntra</span>
            <span>•</span>
            <span>Ajio Luxe</span>
            <span>•</span>
            <span>Reliance Digital</span>
          </div>

          <p className="text-[11px] text-zinc-500">
            Engineered with strict consumer-first ethics.
          </p>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <StoryShareModal />
      <AndroidShareSheetModal />
      <WatchlistDrawer />
      <Toast />
    </div>
  )
}
