import { motion } from 'framer-motion'
import {
  CheckCircle,
  AlertTriangle,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Flame,
  Clock,
  Sparkles,
  Info,
  ExternalLink,
} from 'lucide-react'
import PriceHistoryChart from './PriceHistoryChart'

export default function FakeSaleVerdictCard({ product }) {
  const {
    title,
    category,
    verifiedVariant,
    mrp,
    currentLowestNetPrice,
    bestStore,
    verdictType,
    verdictTitle,
    verdictSubtitle,
    verdictConfidence,
    mrpInflated,
    priceDeltaDaysAgo,
    priceDeltaAmount,
    image,
    average90Day,
  } = product

  const isGenuine = verdictType === 'GENUINE_DEAL'
  const isFakeSale = verdictType === 'FAKE_SALE_WARNING'
  const isZeroBias = verdictType === 'ZERO_BIAS_PICK'

  const savingsAgainstMrp = mrp - currentLowestNetPrice
  const savingsPercent = Math.round((savingsAgainstMrp / mrp) * 100)
  const savingsAgainstAvg = average90Day - currentLowestNetPrice

  return (
    <motion.section
      key={product.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="max-w-6xl mx-auto px-4 sm:px-6 mb-8"
    >
      <div
        className={`surface-card rounded-3xl p-5 sm:p-7 sm:pb-8 relative overflow-hidden transition-all ${
          isFakeSale
            ? 'border-rose-500/30 shadow-[0_0_50px_rgba(244,63,94,0.12)]'
            : isZeroBias
            ? 'border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.12)]'
            : 'border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.15)]'
        }`}
      >
        {/* Top ambient colored line */}
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] ${
            isFakeSale
              ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500'
              : isZeroBias
              ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500'
              : 'bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500'
          }`}
        />

        {/* Top Header: Product Info & High-Impact Verdict Badge */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div className="flex items-start gap-4 sm:gap-5">
            {/* Product Thumbnail */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-zinc-900 border border-white/10 shrink-0 overflow-hidden shadow-inner group">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-400">
                  {category}
                </span>
                <span className="text-zinc-600">•</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.05] border border-white/[0.08] text-zinc-300">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  {verifiedVariant}
                </span>
              </div>

              <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-white mb-2 leading-snug">
                {title}
              </h2>

              {/* Price summary row */}
              <div className="flex flex-wrap items-baseline gap-3">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xs text-zinc-400">Effective Best:</span>
                  <span className="font-mono-numbers text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    ₹{currentLowestNetPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="font-mono-numbers text-sm text-zinc-500 line-through">
                    ₹{mrp.toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`font-mono-numbers text-xs font-bold px-2 py-0.5 rounded-md ${
                      isFakeSale
                        ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {isFakeSale ? 'Fake MRP' : `${savingsPercent}% Net Off`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* High Contrast Verdict Badge (Hero Status) */}
          <div className="lg:text-right shrink-0">
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border font-bold text-sm sm:text-base tracking-tight shadow-xl ${
                isFakeSale
                  ? 'bg-rose-500/15 border-rose-500/40 text-[#F43F5E] shadow-rose-950/30'
                  : isZeroBias
                  ? 'bg-amber-500/15 border-amber-500/40 text-[#F59E0B] shadow-amber-950/30'
                  : 'bg-emerald-500/15 border-emerald-500/40 text-[#10B981] shadow-emerald-950/30'
              }`}
            >
              {isFakeSale ? (
                <AlertTriangle className="w-5 h-5 shrink-0 animate-bounce" strokeWidth={2} />
              ) : isZeroBias ? (
                <ShieldCheck className="w-5 h-5 shrink-0" strokeWidth={2} />
              ) : (
                <Flame className="w-5 h-5 shrink-0 text-emerald-400" strokeWidth={2} />
              )}
              <span>{verdictTitle}</span>
            </div>

            <div className="mt-2 text-xs text-zinc-400 flex items-center lg:justify-end gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
              <span>Zero-Bias Confidence:</span>
              <span className="font-mono-numbers font-bold text-zinc-200">
                {verdictConfidence}%
              </span>
            </div>
          </div>
        </div>

        {/* Plain-English Consumer-Advocate Explanation */}
        <div
          className={`my-5 p-3.5 sm:p-4 rounded-2xl border flex items-start gap-3.5 ${
            isFakeSale
              ? 'bg-rose-950/20 border-rose-500/20 text-rose-200'
              : isZeroBias
              ? 'bg-amber-950/20 border-amber-500/20 text-amber-200'
              : 'bg-emerald-950/20 border-emerald-500/20 text-emerald-200'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {isFakeSale ? (
              <AlertTriangle className="w-5 h-5 text-rose-400" />
            ) : isZeroBias ? (
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            ) : (
              <Sparkles className="w-5 h-5 text-emerald-400" />
            )}
          </div>
          <div>
            <h3 className="font-bold text-sm text-zinc-100 mb-0.5">
              Consumer Advocate Analysis
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
              {verdictSubtitle}
            </p>
          </div>
        </div>

        {/* 90-Day Interactive Area Chart */}
        <div className="pt-2">
          <PriceHistoryChart product={product} />
        </div>
      </div>
    </motion.section>
  )
}

