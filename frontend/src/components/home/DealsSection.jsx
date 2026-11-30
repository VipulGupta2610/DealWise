import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowUpRight, AlertTriangle, ArrowRight } from 'lucide-react'
import { selectAllProducts, openProductDetails, navigateTo } from '../../app/comparisonSlice'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

export default function DealsSection() {
  const dispatch = useDispatch()
  const allProducts = useSelector(selectAllProducts)
  const sampleComparison = allProducts['macbook-air-m3'] || Object.values(allProducts)[0]
  const verifiedDeals = Object.values(allProducts).filter((p) => p.isDeal).slice(0, 3)

  return (
    <section className="py-20 sm:py-28 bg-[#EFECE6] border-y border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Visual Demonstration: Same Product, Different Prices */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#059669]">
              Compare Prices
            </span>
            <h2 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] leading-[1.05]">
              Same product. <br />
              Up to ₹15,000 difference.
            </h2>
            <p className="text-base text-[#4A4A58] leading-relaxed">
              Retailers price the exact same Indian SKU differently once you factor in bank instant discounts, store coupons, and shipping. DealWise computes the net checkout price for every store side-by-side.
            </p>
            <div className="pt-2">
              <button
                onClick={() => dispatch(openProductDetails(sampleComparison.id))}
                className="btn-primary px-6 py-3.5 text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Inspect {sampleComparison.brand} Breakdown</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Side-by-side Live Retailer Matrix Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-7 border border-black/[0.08] shadow-[0_24px_60px_-15px_rgba(11,11,15,0.1)]"
          >
            <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-black/[0.06]">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={sampleComparison.image}
                  alt={sampleComparison.title}
                  className="w-12 h-12 rounded-xl object-cover bg-[#F7F6F2] shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#787887]">
                    Illustrative Comparison
                  </div>
                  <div className="font-sans-display font-bold text-base sm:text-lg text-[#0B0B0F] truncate">
                    {sampleComparison.title}
                  </div>
                </div>
              </div>
              <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#059669]/10 text-[#059669] text-xs font-bold shrink-0">
                {sampleComparison.stores.length} stores
              </span>
            </div>

            <div className="space-y-2.5">
              {sampleComparison.stores.map((store, i) => (
                <div
                  key={store.id}
                  onClick={() => dispatch(openProductDetails(sampleComparison.id))}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer ${
                    i === 0
                      ? 'bg-[#059669]/[0.06] border-[#059669]/30'
                      : 'bg-[#F7F6F2]/70 border-black/[0.05] hover:bg-[#F7F6F2]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-numbers text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-black/[0.06] text-[#0B0B0F]">
                      {store.logoText}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#0B0B0F] flex items-center gap-2">
                        {store.name}
                        {i === 0 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#059669]">
                            <CheckCircle2 className="w-3 h-3" /> Lowest
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#787887]">{store.bankOfferText}</div>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between sm:justify-end gap-3 pl-1 sm:pl-0">
                    <span className="font-mono-numbers text-xs text-[#787887] line-through">
                      {formatINR(store.basePrice)}
                    </span>
                    <span
                      className={`font-mono-numbers text-lg font-extrabold ${
                        i === 0 ? 'text-[#059669]' : 'text-[#0B0B0F]'
                      }`}
                    >
                      {formatINR(store.netPrice)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Verified Deals Strip */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#787887]">
              Audited Offers
            </span>
            <h3 className="font-sans-display text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] mt-1">
              Verified genuine price drops
            </h3>
          </div>
          <button
            onClick={() => dispatch(navigateTo('deals'))}
            className="text-sm font-semibold text-[#0B0B0F] hover:text-[#5046E5] inline-flex items-center gap-1 cursor-pointer"
          >
            <span>All Deals</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {verifiedDeals.map((deal, idx) => {
            const isSpike = deal.buyingInsight?.status === 'CAUTION_PRICE_SPIKED'
            return (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => dispatch(openProductDetails(deal.id))}
                className="bg-white rounded-3xl p-5 border border-black/[0.07] surface-card-hover cursor-pointer flex items-center gap-4"
              >
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-20 h-20 rounded-2xl object-cover bg-[#F7F6F2] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    {isSpike ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#E11D48]">
                        <AlertTriangle className="w-3 h-3" /> MRP Inflated
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                        {deal.dealBadge}
                      </span>
                    )}
                  </div>
                  <h4 className="font-sans-display font-bold text-sm text-[#0B0B0F] line-clamp-2">
                    {deal.title}
                  </h4>
                  <div className="flex items-baseline gap-2 mt-1.5">
                    <span className="font-mono-numbers text-base font-extrabold text-[#0B0B0F]">
                      {formatINR(deal.currentLowestNetPrice)}
                    </span>
                    <span className="font-mono-numbers text-xs text-[#787887] line-through">
                      {formatINR(deal.mrp)}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
