import { ExternalLink, ShieldCheck, Zap, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react'

export default function StoreOfferCard({ store, rank, isLowestOverall }) {
  const {
    name,
    logoText,
    accentColor,
    basePrice,
    mrp,
    bankOfferText,
    bankDiscount,
    netPrice,
    deliveryEta,
    inStock,
    isZeroBiasVerified,
    commissionTag,
    variantLocked,
    storeUrl,
  } = store

  const isRankOne = rank === 1

  return (
    <div
      className={`surface-card rounded-2xl p-4 sm:p-5 relative transition-all duration-300 surface-card-hover ${
        isRankOne
          ? 'border-emerald-500/40 bg-gradient-to-b from-[#13161c] to-[#101217] shadow-[0_0_30px_rgba(16,185,129,0.12)]'
          : 'border-white/[0.07] bg-[#111216]'
      }`}
    >
      {/* Rank indicator badge */}
      <div className="flex items-center justify-between mb-3.5 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center justify-center w-6 h-6 rounded-lg text-xs font-mono-numbers font-bold ${
              isRankOne
                ? 'bg-emerald-500 text-zinc-950 shadow-md'
                : 'bg-white/[0.07] text-zinc-400'
            }`}
          >
            #{rank}
          </span>

          <span className="font-bold text-sm sm:text-base text-white tracking-tight">
            {name}
          </span>

          {isLowestOverall && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Lowest Price
            </span>
          )}
        </div>

        {/* Variant Lock Pill */}
        <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] text-zinc-400 font-mono-numbers">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>{variantLocked}</span>
        </div>
      </div>

      {/* Main Pricing & Bank Offer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Base Price & Bank Offer */}
        <div className="md:col-span-7 space-y-2">
          {/* Bank Offer Pill */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-500/10 border border-amber-500/25 text-amber-300">
              <Zap className="w-3 h-3 text-amber-400 fill-amber-400/20 shrink-0" />
              <span>{bankOfferText}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span>
              Base Listed Price:{' '}
              <span className="font-mono-numbers font-semibold text-zinc-200">
                ₹{basePrice.toLocaleString('en-IN')}
              </span>
            </span>
            <span className="text-zinc-600">•</span>
            <span>
              ETA: <span className="text-zinc-300">{deliveryEta}</span>
            </span>
          </div>
        </div>

        {/* Net Effective Price & CTA */}
        <div className="md:col-span-5 flex items-center justify-between md:justify-end gap-4 pt-2 md:pt-0 border-t md:border-t-0 border-white/[0.06]">
          <div className="text-left md:text-right">
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 block">
              Net Effective Price
            </span>
            <span
              className={`font-mono-numbers text-xl sm:text-2xl font-extrabold tracking-tight ${
                isRankOne ? 'text-emerald-400' : 'text-zinc-100'
              }`}
            >
              ₹{netPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <a
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-4 py-2 sm:px-4.5 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-tight transition-all duration-200 active:scale-95 shrink-0 ${
              isRankOne
                ? 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                : 'bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/10'
            }`}
          >
            <span>{isRankOne ? 'Buy Cheapest' : 'Visit Store'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Honest Transparency Micro-Tag on bottom */}
      <div className="mt-3.5 pt-2.5 border-t border-white/[0.04] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-1.5 text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
          <span className="font-mono-numbers">{commissionTag}</span>
        </div>

        <div className="flex items-center gap-2 text-zinc-500 font-mono-numbers text-[10px]">
          <span>Price verified & audited live</span>
        </div>
      </div>
    </div>
  )
}

