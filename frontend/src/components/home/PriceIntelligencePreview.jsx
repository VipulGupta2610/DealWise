import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { MOCK_PRODUCTS } from '../../data/mockProducts'
import { openProductDetails } from '../../app/comparisonSlice'
import { cn } from '../../utils/cn'

const formatINR = (n) => `₹${new Intl.NumberFormat('en-IN').format(n)}`

const showcaseIds = ['sony-wh1000xm5', 'iphone-16-pro', 'macbook-air-m3', 'galaxy-s24-ultra']

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  const pt = payload[0].payload
  return (
    <div className="bg-[#14141B] text-white px-4 py-3 rounded-2xl border border-white/15 shadow-2xl">
      <div className="text-[11px] font-semibold text-white/50">{label}</div>
      <div className="font-mono-numbers text-lg font-extrabold text-white mt-0.5">
        {formatINR(pt.price)}
      </div>
      {pt.note && <div className="text-xs text-[#10B981] mt-1">{pt.note}</div>}
    </div>
  )
}

export default function PriceIntelligencePreview() {
  const dispatch = useDispatch()
  const [selectedId, setSelectedId] = useState('sony-wh1000xm5')
  const product = MOCK_PRODUCTS[selectedId] || MOCK_PRODUCTS['iphone-16-pro']
  const chartData = product.historyRanges['90d'] || []
  const isSpike = product.buyingInsight?.status === 'CAUTION_PRICE_SPIKED'

  return (
    <section className="py-24 sm:py-32 bg-[#0B0B0F] text-white relative overflow-hidden">
      {/* Subtle atmospheric dark glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-[#5046E5]/15 rounded-full blur-[180px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#10B981]">
              Price History & Fake-Sale Audit
            </span>
            <h2 className="font-sans-display text-3xl sm:text-5xl font-extrabold mt-2 leading-[1.05]">
              See the 90-day truth behind every "discount".
            </h2>
          </div>

          {/* Switcher Pills */}
          <div className="flex flex-wrap gap-2">
            {showcaseIds.map((id) => {
              const p = MOCK_PRODUCTS[id]
              if (!p) return null
              const active = id === selectedId
              return (
                <button
                  key={id}
                  onClick={() => setSelectedId(id)}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border',
                    active
                      ? 'bg-white text-[#0B0B0F] border-white'
                      : 'bg-white/[0.05] text-white/75 border-white/10 hover:bg-white/10'
                  )}
                >
                  {p.brand} {p.id === 'sony-wh1000xm5' ? 'XM5' : p.id === 'iphone-16-pro' ? 'iPhone 16 Pro' : p.id === 'macbook-air-m3' ? 'MacBook Air' : 'S24 Ultra'}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Chart & Verdict Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-[#14141B] border border-white/10 rounded-3xl p-5 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-semibold text-white/50">90-Day Tracked Street Price</div>
                <div className="font-sans-display font-bold text-lg sm:text-xl text-white mt-0.5">
                  {product.title}
                </div>
              </div>
              <button
                onClick={() => dispatch(openProductDetails(product.id))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Full Audit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="h-[260px] sm:h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="darkPriceFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor={isSpike ? '#F43F5E' : '#10B981'}
                        stopOpacity={0.38}
                      />
                      <stop
                        offset="100%"
                        stopColor={isSpike ? '#F43F5E' : '#10B981'}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    stroke="rgba(255,255,255,0.35)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.35)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={64}
                    domain={['auto', 'auto']}
                    tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke={isSpike ? '#F43F5E' : '#10B981'}
                    strokeWidth={2.5}
                    fill="url(#darkPriceFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Verdict & 90D Metrics */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div
              className={cn(
                'rounded-3xl p-6 border flex-1 flex flex-col justify-between',
                isSpike
                  ? 'bg-[#F43F5E]/10 border-[#F43F5E]/30'
                  : 'bg-[#10B981]/10 border-[#10B981]/30'
              )}
            >
              <div>
                <div
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4',
                    isSpike
                      ? 'bg-[#F43F5E] text-white'
                      : 'bg-[#10B981] text-[#0B0B0F]'
                  )}
                >
                  {isSpike ? (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Fake Sale Detected
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Genuine Deal ({product.buyingInsight.confidence}% Confidence)
                    </>
                  )}
                </div>

                <h3 className="font-sans-display font-bold text-xl text-white leading-snug">
                  {product.buyingInsight.verdictTitle}
                </h3>
                <p className="text-sm text-white/70 mt-3 leading-relaxed">
                  {product.buyingInsight.explanation}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-white/10">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">
                    90D Low
                  </div>
                  <div className="font-mono-numbers text-sm sm:text-base font-bold text-[#10B981] mt-0.5">
                    {formatINR(product.buyingInsight.lowest90d)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">
                    90D Avg
                  </div>
                  <div className="font-mono-numbers text-sm sm:text-base font-bold text-white mt-0.5">
                    {formatINR(product.buyingInsight.average90d)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">
                    90D Peak
                  </div>
                  <div className="font-mono-numbers text-sm sm:text-base font-bold text-[#F43F5E] mt-0.5">
                    {formatINR(product.buyingInsight.highest90d)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
