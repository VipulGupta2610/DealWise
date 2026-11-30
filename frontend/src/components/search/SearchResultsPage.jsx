import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Search, SlidersHorizontal, RotateCcw, X } from 'lucide-react'
import {
  selectAllProducts,
  selectSearchQuery,
  selectSelectedCategory,
  selectSelectedBrand,
  selectMaxPriceFilter,
  selectSortBy,
  setSearchQuery,
  setSelectedCategory,
  setSelectedBrand,
  setMaxPriceFilter,
  setSortBy,
} from '../../app/comparisonSlice'
import { CATEGORIES } from '../../data/mockProducts'
import ProductCard from '../common/ProductCard'
import { cn } from '../../utils/cn'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

export default function SearchResultsPage() {
  const dispatch = useDispatch()
  const allProducts = useSelector(selectAllProducts)
  const searchQuery = useSelector(selectSearchQuery)
  const selectedCategory = useSelector(selectSelectedCategory)
  const selectedBrand = useSelector(selectSelectedBrand)
  const maxPriceFilter = useSelector(selectMaxPriceFilter)
  const sortBy = useSelector(selectSortBy)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const productArray = Object.values(allProducts)
  const brands = ['all', ...Array.from(new Set(productArray.map((p) => p.brand)))]

  const filtered = productArray
    .filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false
      if (p.currentLowestNetPrice > maxPriceFilter) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const match =
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
        if (!match) return false
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'lowest_price') return a.currentLowestNetPrice - b.currentLowestNetPrice
      if (sortBy === 'popularity') return b.reviewsCount - a.reviewsCount
      if (sortBy === 'retailers') return b.retailersCount - a.retailersCount
      return b.savingsPercent - a.savingsPercent
    })

  const handleReset = () => {
    dispatch(setSearchQuery(''))
    dispatch(setSelectedCategory('all'))
    dispatch(setSelectedBrand('all'))
    dispatch(setMaxPriceFilter(250000))
    dispatch(setSortBy('lowest_price'))
  }

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-black/[0.08]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
              Catalog Explorer
            </span>
            <h1 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] mt-1">
              {searchQuery.trim() ? `Results for "${searchQuery}"` : 'Compare All Products'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-black/[0.08] text-xs font-bold text-[#0B0B0F] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              aria-label="Sort products"
              className="px-4 py-2.5 rounded-full bg-white border border-black/[0.08] text-xs sm:text-sm font-semibold text-[#0B0B0F] focus:outline-none cursor-pointer"
            >
              <option value="lowest_price">Sort: Lowest Price</option>
              <option value="popularity">Sort: Popularity</option>
              <option value="retailers">Sort: Most Retailers</option>
              <option value="recent">Sort: Biggest % Off</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Filters */}
          <aside
            className={cn(
              'lg:col-span-3 bg-white rounded-3xl p-6 border border-black/[0.08] space-y-6',
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-sans-display font-bold text-base text-[#0B0B0F]">Filters</span>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5046E5] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#787887] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Filter by keyword..."
                className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#F7F6F2] border border-black/[0.06] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
              />
              {searchQuery && (
                <button
                  onClick={() => dispatch(setSearchQuery(''))}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#787887] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#787887] mb-2.5">
                Category
              </div>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => dispatch(setSelectedCategory(cat.id))}
                    className={cn(
                      'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer',
                      selectedCategory === cat.id
                        ? 'bg-[#0B0B0F] text-white'
                        : 'text-[#4A4A58] hover:bg-[#F7F6F2]'
                    )}
                  >
                    <span>{cat.name}</span>
                    <span className="font-mono-numbers opacity-70">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#787887] mb-2.5">
                Brand
              </div>
              <div className="flex flex-wrap gap-1.5">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => dispatch(setSelectedBrand(brand))}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border',
                      selectedBrand === brand
                        ? 'bg-[#5046E5] text-white border-[#5046E5]'
                        : 'bg-[#F7F6F2] text-[#4A4A58] border-black/[0.06] hover:border-black/20'
                    )}
                  >
                    {brand === 'all' ? 'All' : brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold uppercase tracking-wider text-[#787887]">Max Price</span>
                <span className="font-mono-numbers font-bold text-[#0B0B0F]">
                  {formatINR(maxPriceFilter)}
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={250000}
                step={5000}
                value={maxPriceFilter}
                onChange={(e) => dispatch(setMaxPriceFilter(Number(e.target.value)))}
                className="w-full accent-[#0B0B0F] cursor-pointer"
              />
            </div>
          </aside>

          {/* Results Grid */}
          <div className="lg:col-span-9 space-y-6">
            <div className="text-xs font-semibold text-[#787887]">
              Showing <span className="font-mono-numbers text-[#0B0B0F] font-bold">{filtered.length}</span> verified products
            </div>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-black/[0.08] space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#F7F6F2] mx-auto flex items-center justify-center text-[#787887]">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="font-sans-display font-bold text-xl text-[#0B0B0F]">
                  No matching products found
                </h3>
                <p className="text-sm text-[#4A4A58] max-w-md mx-auto">
                  Try clearing your filters or searching for Apple, Sony, Samsung, OnePlus, or Dell.
                </p>
                <button onClick={handleReset} className="btn-primary px-6 py-2.5 text-sm cursor-pointer">
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
