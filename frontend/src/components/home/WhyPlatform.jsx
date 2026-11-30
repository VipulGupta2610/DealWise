import { motion } from 'framer-motion'
import { ShieldCheck, AlertTriangle, CreditCard, Clock } from 'lucide-react'

const pillars = [
  {
    icon: ShieldCheck,
    accent: 'text-[#059669] bg-[#059669]/10',
    title: 'Zero-Bias Rankings',
    desc: 'We never accept paid placements. Even if a retailer offers 0% affiliate commission (like Croma or Samsung Direct), they still rank #1 if their net price is lowest.',
  },
  {
    icon: AlertTriangle,
    accent: 'text-[#E11D48] bg-[#E11D48]/10',
    title: 'Fake-Sale Detection',
    desc: 'Stores routinely hike MRP before Big Billion Days or Great Indian Festival. We audit 90-day selling history to flag artificial "40% OFF" banners.',
  },
  {
    icon: CreditCard,
    accent: 'text-[#5046E5] bg-[#5046E5]/10',
    title: 'True Bank-Card Math',
    desc: 'Sticker prices lie. DealWise automatically factors in HDFC, ICICI, SBI & Axis instant bank discounts plus delivery fees to show your real checkout total.',
  },
  {
    icon: Clock,
    accent: 'text-[#D97706] bg-[#D97706]/10',
    title: 'Instant Price Drop Alerts',
    desc: 'Set your exact target price once. We monitor SKU changes and alert you the moment a genuine historic low hits.',
  },
]

export default function WhyPlatform() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-4"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
              Smart Shopping
            </span>
            <h2 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] leading-[1.05]">
              Built for shoppers who read the fine print.
            </h2>
            <p className="text-base text-[#4A4A58] leading-relaxed">
              Affiliate blogs push whichever store pays them the highest cut. DealWise is engineered from the ground up as a consumer-advocate price engine for India.
            </p>
          </motion.div>

          {/* Right Editorial List (No repetitive box grid) */}
          <div className="lg:col-span-7 divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {pillars.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="py-7 sm:py-8 flex items-start gap-5"
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${item.accent}`}>
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-sans-display font-bold text-lg sm:text-xl text-[#0B0B0F]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A4A58] mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
