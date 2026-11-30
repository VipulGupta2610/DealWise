import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { navigateTo, executeSearch } from '../../app/comparisonSlice'

export default function Footer() {
  const dispatch = useDispatch()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
      className="bg-[#0B0B0F] text-white border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3L21 12L12 21L3 12L12 3Z" fill="#5046E5" />
                  <circle cx="12" cy="12" r="3" fill="#10B981" />
                </svg>
              </div>
              <span className="font-sans-display font-extrabold text-xl tracking-tight">
                DealWise
              </span>
            </div>
            <p className="text-sm sm:text-base text-white/65 max-w-sm leading-relaxed">
              Shopping intelligence for India. Compare net effective prices after bank cards, spot fake MRP hikes, and buy at genuine lows.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-xs font-medium text-[#10B981]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero-Bias Rankings • 0 Sponsored Placements</span>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">Platform</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button onClick={() => dispatch(navigateTo('search'))} className="hover:text-white transition-colors cursor-pointer">
                  Compare Prices
                </button>
              </li>
              <li>
                <button onClick={() => dispatch(navigateTo('deals'))} className="hover:text-white transition-colors cursor-pointer">
                  Verified Deals
                </button>
              </li>
              <li>
                <button onClick={() => dispatch(navigateTo('dashboard'))} className="hover:text-white transition-colors cursor-pointer">
                  Price Alerts
                </button>
              </li>
              <li>
                <button onClick={() => dispatch(navigateTo('admin'))} className="hover:text-white transition-colors cursor-pointer">
                  System Health
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">Categories</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {['Smartphones', 'Laptops', 'Headphones', 'Tablets'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => dispatch(executeSearch(cat))}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">Support & Admin</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button onClick={() => dispatch(navigateTo('feedback'))} className="hover:text-white transition-colors cursor-pointer">
                  Give Feedback
                </button>
              </li>
              <li>
                <button onClick={() => dispatch(navigateTo('business'))} className="hover:text-white transition-colors cursor-pointer">
                  Business & Partnerships
                </button>
              </li>
              <li>
                <button onClick={() => dispatch(navigateTo('admin'))} className="hover:text-white transition-colors cursor-pointer">
                  Admin Pages
                </button>
              </li>
              <li>
                <button onClick={() => dispatch(navigateTo('about'))} className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                  <span>Our Methodology</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} DealWise India. Built for transparent shopping.</p>
          <p className="max-w-xl sm:text-right">
            Affiliate Disclosure: Some retailer links may earn DealWise a standard commission at zero extra cost to you. Rankings are strictly sorted by lowest net effective price.
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
