import { motion } from 'framer-motion'
import { Search, BarChart3, ShieldCheck } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Search,
    title: 'Paste any URL or search',
    desc: 'Drop an Amazon, Flipkart, or Croma product link — or search by model name. We resolve the exact Indian GS1 SKU & storage variant.',
  },
  {
    num: '02',
    icon: BarChart3,
    title: 'Audit net prices & 90D history',
    desc: 'We stack every authorized retailer side-by-side, deduct eligible bank card instant discounts, and check for pre-sale MRP inflation.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Buy now or set a target alert',
    desc: 'Get a clear Buy Now or Wait verdict. If the price is high, lock in a target alert and let DealWise watch the market.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
            How It Works
          </span>
          <h2 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] mt-2 leading-[1.05]">
            Three seconds from link to truth.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative pt-6 border-t-2 border-[#0B0B0F]"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-numbers text-4xl sm:text-5xl font-extrabold text-[#0B0B0F]/15">
                    {step.num}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white border border-black/[0.08] flex items-center justify-center text-[#0B0B0F] shadow-2xs">
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                </div>
                <h3 className="font-sans-display font-bold text-xl text-[#0B0B0F]">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A4A58] mt-2.5 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
