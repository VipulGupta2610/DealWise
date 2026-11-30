import { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectAllProducts } from '../../app/comparisonSlice'
import { CATEGORIES } from '../../data/mockProducts'
import ProductCard from '../common/ProductCard'
import { cn } from '../../utils/cn'

export default function DealsPage() {
  const allProducts = useSelector(selectAllProducts)
  const [cat, setCat] = useState('all')

  const deals = Object.values(allProducts).filter((p) => {
    if (!p.isDeal) return false
    if (cat !== 'all' && p.category !== cat) return false
    return true
  })

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#059669]">
            Audited Offers • Illustrative Demo Data
          </span>
          <h1 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] mt-2">
            Verified Deals
          </h1>
          <p className="text-base text-[#4A4A58] mt-2">
            Every offer below is checked against 90-day street pricing so you can spot real drops vs inflated MRP tricks.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-6 mb-6 border-b border-black/[0.08]">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={cn(
                'shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer',
                cat === c.id
                  ? 'bg-[#0B0B0F] text-white'
                  : 'bg-white text-[#4A4A58] border border-black/[0.08] hover:border-black/20'
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal, idx) => (
            <ProductCard key={deal.id} product={deal} index={idx} />
          ))}
        </div>
      </div>
    </div>
  )
}
