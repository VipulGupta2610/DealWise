import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import {
  Heart,
  Share2,
  Bell,
  ExternalLink,
  Star,
  ChevronRight,
  Home,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Truck,
  Tag,
  ArrowLeft,
} from 'lucide-react'
import {
  selectActiveProduct,
  selectAllProducts,
  selectActiveHistoryRange,
  selectSelectedVariant,
  setActiveHistoryRange,
  setSelectedVariant,
  navigateTo,
} from '../../app/comparisonSlice'
import {
  selectWishlist,
  toggleWishlist,
  openAlertModal,
  setShareModalOpen,
  showToast,
} from '../../app/watchlistSlice'
import ProductCard from '../common/ProductCard'
import { cn } from '../../utils/cn'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  const pt = payload[0].payload
  return (
    <div className="bg-[#0B0B0F] text-white px-4 py-3 rounded-2xl shadow-2xl border border-white/10">
      <div className="text-[11px] font-semibold text-white/60">{label}</div>
      <div className="font-mono-numbers text-base font-extrabold mt-0.5">
        {formatINR(pt.price)}
      </div>
      {pt.note && <div className="text-xs text-[#10B981] mt-1">{pt.note}</div>}
    </div>
  )
}

export default function ProductDetailPage() {
  const dispatch = useDispatch()
  const product = useSelector(selectActiveProduct)
  const allProducts = useSelector(selectAllProducts)
  const activeHistoryRange = useSelector(selectActiveHistoryRange)
  const selectedVariant = useSelector(selectSelectedVariant)
  const wishlist = useSelector(selectWishlist)

  const [activeImageIdx, setActiveImageIdx] = useState(0)

  if (!product) return null

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const currentImg = gallery[activeImageIdx] || product.image
  const isSaved = wishlist.includes(product.id)
  const isPriceSpiked = product.buyingInsight?.status === 'CAUTION_PRICE_SPIKED'
  const sortedStores = [...(product.stores || [])].sort((a, b) => a.netPrice - b.netPrice)
  const historyData = product.historyRanges?.[activeHistoryRange] || product.historyRanges?.['90d'] || []
  const similarItems = (product.similarProducts || [])
    .map((id) => allProducts[id])
    .filter(Boolean)

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product.id))
    dispatch(
      showToast({
        message: isSaved ? 'Removed from Watchlist' : 'Saved to Watchlist',
        type: 'info',
      })
    )
  }

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-[#787887] mb-8 overflow-x-auto scrollbar-none whitespace-nowrap">
          <button
            onClick={() => dispatch(navigateTo('home'))}
            className="inline-flex items-center gap-1 hover:text-[#0B0B0F] transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <button
            onClick={() => dispatch(navigateTo('search'))}
            className="hover:text-[#0B0B0F] transition-colors cursor-pointer"
          >
            {product.categoryName}
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#0B0B0F] font-semibold truncate">{product.title}</span>
        </nav>

        {/* Main 2-Column Editorial Product Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Gallery + Variants */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="bg-white rounded-3xl p-3 border border-black/[0.08] shadow-[0_20px_50px_-15px_rgba(11,11,15,0.1)]"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#EFECE6] relative">
                <img
                  src={currentImg}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[#0B0B0F] border border-black/[0.06]">
                  Model: {product.model}
                </span>
              </div>
            </motion.div>

            {/* Thumbnails */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img + i}
                    onClick={() => setActiveImageIdx(i)}
                    className={cn(
                      'w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-white',
                      activeImageIdx === i
                        ? 'border-[#0B0B0F] scale-105'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Variant Selectors */}
            <div className="bg-white rounded-3xl p-5 border border-black/[0.08] space-y-5">
              {product.variants?.storage?.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#787887] mb-2.5">
                    Configuration / Size
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.storage.map((st) => (
                      <button
                        key={st}
                        onClick={() => dispatch(setSelectedVariant({ storage: st }))}
                        className={cn(
                          'px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border',
                          selectedVariant.storage === st
                            ? 'bg-[#0B0B0F] text-white border-[#0B0B0F]'
                            : 'bg-[#F7F6F2] text-[#0B0B0F] border-black/[0.06] hover:border-black/20'
                        )}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.variants?.colors?.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#787887] mb-2.5">
                    Finish:{' '}
                    <span className="text-[#0B0B0F] normal-case font-semibold">
                      {selectedVariant.color || product.variants.colors[0].name}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.variants.colors.map((c) => {
                      const active = selectedVariant.color === c.name
                      return (
                        <button
                          key={c.name}
                          onClick={() => dispatch(setSelectedVariant({ color: c.name }))}
                          title={c.name}
                          aria-label={c.name}
                          className={cn(
                            'w-8 h-8 rounded-full border transition-all cursor-pointer relative',
                            active
                              ? 'ring-2 ring-offset-2 ring-[#5046E5] scale-110'
                              : 'border-black/20 hover:scale-105'
                          )}
                          style={{ backgroundColor: c.hex }}
                        />
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Info, Verdict, Store Offers, Chart, Specs */}
          <div className="lg:col-span-7 space-y-8">
            {/* Title & Summary */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#5046E5]">
                    {product.brand}
                  </span>
                  <span className="text-[#787887]">•</span>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B0B0F]">
                    <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                    <span>{product.rating}</span>
                    <span className="text-[#787887]">
                      ({new Intl.NumberFormat('en-IN').format(product.reviewsCount)} reviews)
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => dispatch(navigateTo('search'))}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#787887] hover:text-[#0B0B0F] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All products</span>
                </button>
              </div>

              <h1 className="font-sans-display text-2xl sm:text-4xl font-extrabold text-[#0B0B0F] leading-[1.12]">
                {product.title}
              </h1>

              <p className="text-xs sm:text-sm font-medium text-[#787887]">
                Verified SKU: {product.verifiedVariant}
              </p>

              {/* Hero Price & Action Bar */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <div className="text-xs font-semibold text-[#787887]">
                    Best Net Effective Price on{' '}
                    <span className="text-[#0B0B0F] font-bold">{product.bestStore}</span>
                  </div>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="font-mono-numbers text-3xl sm:text-4xl font-extrabold text-[#059669]">
                      {formatINR(product.currentLowestNetPrice)}
                    </span>
                    <span className="font-mono-numbers text-sm sm:text-base text-[#787887] line-through">
                      {formatINR(product.mrp)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => dispatch(openAlertModal(product))}
                    className="btn-primary px-5 py-3 text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Bell className="w-4 h-4" />
                    <span>Set Price Alert</span>
                  </button>

                  <button
                    onClick={handleToggleWishlist}
                    aria-label="Toggle watchlist"
                    className={cn(
                      'p-3 rounded-full border transition-all cursor-pointer',
                      isSaved
                        ? 'bg-[#E11D48] text-white border-[#E11D48]'
                        : 'bg-[#F7F6F2] text-[#0B0B0F] border-black/[0.08] hover:bg-[#EFECE6]'
                    )}
                  >
                    <Heart className={cn('w-4 h-4', isSaved && 'fill-current')} />
                  </button>

                  <button
                    onClick={() => dispatch(setShareModalOpen(true))}
                    aria-label="Share deal"
                    className="p-3 rounded-full bg-[#F7F6F2] text-[#0B0B0F] border border-black/[0.08] hover:bg-[#EFECE6] transition-all cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Buying Insight Verdict */}
            {product.buyingInsight && (
              <div
                className={cn(
                  'rounded-3xl p-6 border',
                  isPriceSpiked
                    ? 'bg-[#E11D48]/[0.06] border-[#E11D48]/25'
                    : 'bg-[#059669]/[0.06] border-[#059669]/25'
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold',
                      isPriceSpiked
                        ? 'bg-[#E11D48] text-white'
                        : 'bg-[#059669] text-white'
                    )}
                  >
                    {isPriceSpiked ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Fake Sale / Price Spike Alert
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified Good Time to Buy
                      </>
                    )}
                  </span>

                  <span className="font-mono-numbers text-xs font-bold text-[#4A4A58]">
                    {product.buyingInsight.confidence}% Audit Confidence
                  </span>
                </div>

                <h2 className="font-sans-display font-bold text-lg sm:text-xl text-[#0B0B0F]">
                  {product.buyingInsight.verdictTitle}
                </h2>
                <p className="text-sm text-[#4A4A58] mt-1.5 leading-relaxed">
                  {product.buyingInsight.explanation}
                </p>

                <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-black/[0.08]">
                  <div>
                    <div className="text-[11px] font-semibold text-[#787887]">90-Day Low</div>
                    <div className="font-mono-numbers text-sm sm:text-base font-extrabold text-[#059669]">
                      {formatINR(product.buyingInsight.lowest90d)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-[#787887]">90-Day Average</div>
                    <div className="font-mono-numbers text-sm sm:text-base font-bold text-[#0B0B0F]">
                      {formatINR(product.buyingInsight.average90d)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-[#787887]">90-Day Peak</div>
                    <div className="font-mono-numbers text-sm sm:text-base font-bold text-[#E11D48]">
                      {formatINR(product.buyingInsight.highest90d)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Retailer Comparison Cards */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-sans-display text-xl sm:text-2xl font-extrabold text-[#0B0B0F]">
                  Compare Across {sortedStores.length} Retailers
                </h2>
                <span className="text-xs font-semibold text-[#059669] inline-flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> Sorted by lowest net price
                </span>
              </div>

              <div className="space-y-3">
                {sortedStores.map((store, idx) => (
                  <div
                    key={store.id}
                    className={cn(
                      'bg-white rounded-3xl p-5 border transition-all',
                      idx === 0
                        ? 'border-[#059669]/40 ring-2 ring-[#059669]/10 shadow-md'
                        : 'border-black/[0.08]'
                    )}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-numbers text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#F7F6F2] border border-black/[0.06] text-[#0B0B0F]">
                            {store.logoText}
                          </span>
                          <span className="font-sans-display font-bold text-base text-[#0B0B0F]">
                            {store.name}
                          </span>
                          {idx === 0 && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#059669] text-white text-[10px] font-extrabold uppercase tracking-wider">
                              Lowest Net Price
                            </span>
                          )}
                          {store.affiliateType === 'zero_commission' && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#D97706]/12 text-[#B45309] text-[10px] font-bold">
                              ₹0 Commission
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#4A4A58] pt-1">
                          <span className="inline-flex items-center gap-1">
                            <CreditCard className="w-3.5 h-3.5 text-[#5046E5]" />
                            {store.bankOfferText}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Truck className="w-3.5 h-3.5 text-[#059669]" />
                            {store.deliveryText}
                            {store.deliveryFee > 0 ? ` (+${formatINR(store.deliveryFee)})` : ''}
                          </span>
                          {store.couponText && store.couponText !== 'None' && (
                            <span className="inline-flex items-center gap-1">
                              <Tag className="w-3.5 h-3.5 text-[#D97706]" />
                              Coupon: {store.couponText}
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-[#787887]">
                          {store.verificationStatus} • {store.commissionDisclosure}
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-black/[0.06] shrink-0">
                        <div className="text-left sm:text-right">
                          <div className="font-mono-numbers text-xs text-[#787887] line-through">
                            Base {formatINR(store.basePrice)}
                          </div>
                          <div
                            className={cn(
                              'font-mono-numbers text-2xl font-extrabold',
                              idx === 0 ? 'text-[#059669]' : 'text-[#0B0B0F]'
                            )}
                          >
                            {formatINR(store.netPrice)}
                          </div>
                        </div>

                        <a
                          href={store.storeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all',
                            idx === 0
                              ? 'bg-[#0B0B0F] text-white hover:bg-[#1E1E28]'
                              : 'bg-[#F7F6F2] text-[#0B0B0F] hover:bg-[#EFECE6] border border-black/[0.08]'
                          )}
                        >
                          <span>Visit Store</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Price History Chart */}
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-black/[0.08]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-sans-display text-xl font-extrabold text-[#0B0B0F]">
                    Price History Audit
                  </h2>
                  <p className="text-xs text-[#787887]">
                    Street price fluctuations across verified Indian retailers
                  </p>
                </div>

                <div className="flex items-center gap-1.5 bg-[#F7F6F2] p-1 rounded-full border border-black/[0.06]">
                  {['30d', '90d', '180d', '365d'].map((range) => (
                    <button
                      key={range}
                      onClick={() => dispatch(setActiveHistoryRange(range))}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-bold uppercase transition-all cursor-pointer',
                        activeHistoryRange === range
                          ? 'bg-[#0B0B0F] text-white'
                          : 'text-[#4A4A58] hover:text-[#0B0B0F]'
                      )}
                    >
                      {range === '365d' ? '1Y' : range}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-[240px] sm:h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={historyData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="productHistoryGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5046E5" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="#5046E5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="date"
                      stroke="#787887"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#787887"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      width={60}
                      domain={['auto', 'auto']}
                      tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke="#5046E5"
                      strokeWidth={2.5}
                      fill="url(#productHistoryGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Specifications Table */}
            {product.specs && (
              <div className="bg-white rounded-3xl overflow-hidden border border-black/[0.08]">
                <div className="px-6 py-4 border-b border-black/[0.06]">
                  <h2 className="font-sans-display text-lg font-extrabold text-[#0B0B0F]">
                    Hardware Specifications
                  </h2>
                </div>
                <div className="divide-y divide-black/[0.06]">
                  {Object.entries(product.specs).map(([key, val], idx) => (
                    <div
                      key={key}
                      className={cn(
                        'px-6 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm',
                        idx % 2 === 1 && 'bg-[#F7F6F2]/50'
                      )}
                    >
                      <div className="font-semibold text-[#787887]">{key}</div>
                      <div className="sm:col-span-2 font-medium text-[#0B0B0F]">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Products */}
        {similarItems.length > 0 && (
          <div className="mt-20 pt-12 border-t border-black/[0.08]">
            <h2 className="font-sans-display text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] mb-8">
              Compare Similar Flagships
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarItems.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
