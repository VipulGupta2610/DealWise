import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Tablet,
  Zap,
  LayoutGrid,
  ArrowUpRight,
} from 'lucide-react'
import { CATEGORIES } from '../../data/mockProducts'
import { navigateTo, setSelectedCategory } from '../../app/comparisonSlice'

const iconMap = {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Tablet,
  Zap,
}

export default function TrendingCategories() {
  const dispatch = useDispatch()

  const handleSelect = (id) => {
    dispatch(setSelectedCategory(id))
    dispatch(navigateTo('search'))
  }

  return (
    <section className="py-12 sm:py-16 border-y border-black/[0.06] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
              Categories
            </span>
            <h2 className="font-sans-display text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] mt-1">
              Explore by hardware
            </h2>
          </div>
          <button
            onClick={() => handleSelect('all')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0F] hover:text-[#5046E5] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Browse full catalog</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal scrollable editorial pills on mobile, clean strip on desktop */}
        <div className="flex lg:grid lg:grid-cols-7 gap-3 overflow-x-auto scrollbar-none pb-2 lg:pb-0">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon ? iconMap[cat.icon] || LayoutGrid : LayoutGrid
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => handleSelect(cat.id)}
                className="shrink-0 lg:shrink group flex items-center lg:flex-col lg:items-start justify-between gap-3 px-4 py-3.5 rounded-2xl bg-[#F7F6F2] hover:bg-[#0B0B0F] text-[#0B0B0F] hover:text-white border border-black/[0.06] transition-all duration-300 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-white group-hover:bg-white/10 flex items-center justify-center text-[#0B0B0F] group-hover:text-white transition-colors shadow-2xs">
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold leading-tight whitespace-nowrap">{cat.name}</div>
                  <div className="font-mono-numbers text-[11px] text-[#787887] group-hover:text-white/60 mt-0.5">
                    {cat.count} {cat.count === 1 ? 'item' : 'items'}
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
