import { motion } from 'framer-motion'

export default function AboutMission() {
  return (
    <section className="py-20 sm:py-28 bg-[#EFECE6] border-y border-black/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
            Our Manifesto
          </span>

          <blockquote className="font-sans-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0B0B0F] leading-[1.18] tracking-tight">
            “Indian e-commerce shouldn’t feel like a guessing game of inflated MRPs, hidden bank conditions, and sponsored rankings. Every rupee deserves radical transparency.”
          </blockquote>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-black/[0.1]">
            <div>
              <div className="font-mono-numbers text-2xl sm:text-4xl font-extrabold text-[#0B0B0F]">
                ₹0
              </div>
              <div className="text-xs sm:text-sm text-[#4A4A58] mt-1">
                Paid placement influence
              </div>
            </div>
            <div>
              <div className="font-mono-numbers text-2xl sm:text-4xl font-extrabold text-[#059669]">
                90-Day
              </div>
              <div className="text-xs sm:text-sm text-[#4A4A58] mt-1">
                Verified MRP & street audit
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="font-mono-numbers text-2xl sm:text-4xl font-extrabold text-[#5046E5]">
                6+ Stores
              </div>
              <div className="text-xs sm:text-sm text-[#4A4A58] mt-1">
                Normalized per SKU
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
