import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { navigateTo } from '../../app/comparisonSlice'

export default function CallToAction() {
  const dispatch = useDispatch()

  return (
    <section className="py-24 sm:py-32 bg-[#F7F6F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="space-y-6"
        >
          <h2 className="font-sans-display text-4xl sm:text-6xl font-extrabold text-[#0B0B0F] tracking-tight leading-[1.02]">
            Ready to pay what it’s actually worth?
          </h2>
          <p className="text-base sm:text-lg text-[#4A4A58] max-w-xl mx-auto">
            Compare live demo benchmarks across flagship smartphones, laptops, and audio gear — or inspect our 90-day price-history audits.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => dispatch(navigateTo('search'))}
              className="w-full sm:w-auto btn-primary px-8 py-4 text-base inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Start Comparing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => dispatch(navigateTo('deals'))}
              className="w-full sm:w-auto btn-ghost px-8 py-4 text-base cursor-pointer"
            >
              Explore Verified Deals
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
