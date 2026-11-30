import { ShieldCheck, ArrowUpDown, Filter, Sparkles } from 'lucide-react'
import StoreOfferCard from './StoreOfferCard'

export default function EffectivePriceMatrix({ product }) {
  const { stores } = product

  // Sort stores strictly by net effective price ascending
  const sortedStores = [...stores].sort((a, b) => a.netPrice - b.netPrice)
  const lowestPrice = sortedStores[0]?.netPrice || 0
  const highestPrice = sortedStores[sortedStores.length - 1]?.netPrice || 0
  const spreadDelta = highestPrice - lowestPrice

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Effective Price Comparison Matrix
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono-numbers font-bold bg-white/[0.06] text-zinc-300 border border-white/[0.08]">
              {stores.length} Indian Stores Ranked
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Calculated after auto-applying card discounts, instant cashbacks & platform coupon codes.
          </p>
        </div>

        {/* Spread savings banner */}
        {spreadDelta > 0 && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-medium self-start sm:self-auto">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              Save up to{' '}
              <strong className="font-mono-numbers font-bold text-emerald-400">
                ₹{spreadDelta.toLocaleString('en-IN')}
              </strong>{' '}
              by buying from #1 vs #{sortedStores.length}
            </span>
          </div>
        )}
      </div>

      {/* Cards list */}
      <div className="space-y-3.5">
        {sortedStores.map((store, index) => (
          <StoreOfferCard
            key={store.id}
            store={store}
            rank={index + 1}
            isLowestOverall={index === 0}
          />
        ))}
      </div>
    </section>
  )
}

