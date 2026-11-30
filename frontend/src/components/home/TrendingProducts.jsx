import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { selectAllProducts, navigateTo } from '../../app/comparisonSlice'
import ProductCard from '../common/ProductCard'
import { cn } from '../../utils/cn'

export default function TrendingProducts() {
  const dispatch = useDispatch()
  const allProducts = useSelector(selectAllProducts)
  const [filter, setFilter] = useState('all')

  const products = Object.values(allProducts).filter((p) => {
    if (filter === 'all') return p.isTrending || p.isDeal
    return p.category === filter
  })

  const displayList = products.slice(0, 5)

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
              Trending Now • Illustrative Demo Data
            </span>
            <h2 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] mt-2 leading-[1.05]">
              Most compared this week.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Flagships' },
              { id: 'smartphones', label: 'Smartphones' },
              { id: 'laptops', label: 'Laptops' },
              { id: 'headphones', label: 'Audio' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer',
                  filter === tab.id
                    ? 'bg-[#0B0B0F] text-white'
                    : 'bg-white text-[#4A4A58] border border-black/[0.08] hover:border-black/20'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Asymmetric Editorial Grid: First item featured 2-col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayList.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              featured={idx === 0 && displayList.length >= 3}
            />
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => dispatch(navigateTo('search'))}
            className="btn-ghost px-7 py-3.5 text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <span>View all {Object.keys(allProducts).length} tracked products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
