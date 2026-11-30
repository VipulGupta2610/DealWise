import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { Heart, ArrowUpRight, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { openProductDetails } from '../../app/comparisonSlice'
import { selectWishlist, toggleWishlist, showToast } from '../../app/watchlistSlice'
import { cn } from '../../utils/cn'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

export default function ProductCard({ product, index = 0, featured = false }) {
  const dispatch = useDispatch()
  const wishlist = useSelector(selectWishlist)
  const isSaved = wishlist.includes(product.id)
  const isPriceSpiked = product.buyingInsight?.status === 'CAUTION_PRICE_SPIKED'

  const handleWishlist = (e) => {
    e.stopPropagation()
    dispatch(toggleWishlist(product.id))
    dispatch(
      showToast({
        message: isSaved ? 'Removed from Watchlist' : 'Added to Watchlist',
        type: 'info',
      })
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.35), ease: [0.16, 1, 0.3, 1] }}
      onClick={() => dispatch(openProductDetails(product.id))}
      className={cn(
        'surface-card surface-card-hover rounded-3xl overflow-hidden cursor-pointer group flex flex-col',
        featured && 'lg:flex-row lg:col-span-2'
      )}
    >
      {/* Image */}
      <div
        className={cn(
          'relative overflow-hidden bg-[#EFECE6] shrink-0',
          featured ? 'aspect-[16/10] lg:aspect-auto lg:w-[48%]' : 'aspect-[4/3]'
        )}
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-md text-[#0B0B0F] border border-black/[0.06] shadow-sm">
            {product.categoryName}
          </span>

          <button
            onClick={handleWishlist}
            aria-label={isSaved ? 'Remove from watchlist' : 'Add to watchlist'}
            className={cn(
              'w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer border',
              isSaved
                ? 'bg-[#E11D48] text-white border-[#E11D48]'
                : 'bg-white/90 text-[#0B0B0F] border-black/[0.06] hover:bg-white'
            )}
          >
            <Heart className={cn('w-4 h-4', isSaved && 'fill-current')} strokeWidth={1.75} />
          </button>
        </div>

        {/* Status / Savings Pill */}
        <div className="absolute bottom-3.5 left-3.5">
          {isPriceSpiked ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#E11D48] text-white shadow-md">
              <AlertTriangle className="w-3 h-3" />
              Fake Sale Alert
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#0B0B0F]/85 backdrop-blur-md text-[#10B981] shadow-md">
              <CheckCircle2 className="w-3 h-3" />
              Save {formatINR(product.savingsAmount)} ({product.savingsPercent}%)
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={cn('p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4', featured && 'lg:p-8')}>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#787887]">
              {product.brand}
            </span>
            <span className="text-[11px] font-medium text-[#787887]">
              {product.retailersCount} stores compared
            </span>
          </div>

          <h3
            className={cn(
              'font-sans-display font-bold text-[#0B0B0F] leading-snug group-hover:text-[#5046E5] transition-colors line-clamp-2',
              featured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            )}
          >
            {product.title}
          </h3>

          {featured && (
            <p className="text-sm text-[#4A4A58] line-clamp-2 pt-1">
              {product.buyingInsight?.explanation}
            </p>
          )}
        </div>

        {/* Bottom Pricing */}
        <div className="pt-4 border-t border-black/[0.06] flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold text-[#787887] mb-0.5">
              Lowest on <span className="text-[#0B0B0F]">{product.bestStore}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono-numbers text-xl sm:text-2xl font-extrabold text-[#0B0B0F]">
                {formatINR(product.currentLowestNetPrice)}
              </span>
              <span className="font-mono-numbers text-xs sm:text-sm text-[#787887] line-through">
                {formatINR(product.mrp)}
              </span>
            </div>
          </div>

          <div className="w-10 h-10 rounded-full bg-[#F7F6F2] group-hover:bg-[#0B0B0F] group-hover:text-white text-[#0B0B0F] flex items-center justify-center transition-colors shrink-0">
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
          </div>
        </div>
      </div>
    </motion.article>
  )
}
