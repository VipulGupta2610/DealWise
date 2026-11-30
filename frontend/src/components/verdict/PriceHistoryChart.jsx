import { useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import { TrendingDown, TrendingUp, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react'

// Custom Luxury Floating Glass Tooltip
function CustomGlassTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="glass-panel rounded-xl p-3 shadow-2xl border border-white/15 text-xs pointer-events-none min-w-[190px]">
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-2">
          <span className="font-semibold text-zinc-300">{data.date}</span>
          <span className="text-[10px] uppercase font-mono-numbers tracking-wider text-zinc-500">
            {data.day}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Net Price:</span>
            <span className="font-mono-numbers font-bold text-sm text-emerald-400">
              ₹{data.price.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Advertised MRP:</span>
            <span className="font-mono-numbers text-zinc-400 line-through">
              ₹{data.mrp.toLocaleString('en-IN')}
            </span>
          </div>

          {data.note && (
            <div className="pt-1.5 border-t border-white/5 flex items-start gap-1.5 text-[11px] text-zinc-300 font-medium leading-tight">
              <span className="text-amber-400 shrink-0">•</span>
              <span>{data.note}</span>
            </div>
          )}
        </div>
      </div>
    )
  }
  return null
}

export default function PriceHistoryChart({ product }) {
  const [activeRange, setActiveRange] = useState('90D')
  const { history90Days, verdictType, lowestEver, average90Day, highest90Day } = product

  const isFakeSale = verdictType === 'FAKE_SALE_WARNING'
  const strokeColor = isFakeSale ? '#F43F5E' : verdictType === 'ZERO_BIAS_PICK' ? '#F59E0B' : '#10B981'
  const gradientId = `priceGradient-${product.id}`

  // Format tick numbers for Indian Currency
  const formatYAxis = (val) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`
    if (val >= 1000) return `₹${(val / 1000).toFixed(0)}k`
    return `₹${val}`
  }

  return (
    <div className="w-full">
      {/* Chart Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-wider text-zinc-400">
              90-Day Real-Time Price Audit
            </span>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono-numbers font-semibold bg-white/5 border border-white/10 text-zinc-300">
              Daily Scraped
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">
            Dashed lines represent audited 90-day benchmark levels
          </p>
        </div>

        {/* Quick Range / Zoom toggles */}
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.06] self-start sm:self-auto">
          {['30D', '60D', '90D'].map((range) => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeRange === range
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Container */}
      <div className="h-64 sm:h-72 w-full -ml-2 select-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={history90Days}
            margin={{ top: 10, right: 15, left: -10, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.35} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="date"
              stroke="#52525b"
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tick={{ fill: '#71717a', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              dy={6}
            />

            <YAxis
              stroke="#52525b"
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tickFormatter={formatYAxis}
              tick={{ fill: '#71717a', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              domain={['dataMin - 1500', 'dataMax + 1500']}
              dx={-4}
            />

            <Tooltip content={<CustomGlassTooltip />} />

            {/* Reference Line: 90-Day Low */}
            <ReferenceLine
              y={lowestEver}
              stroke="#10B981"
              strokeDasharray="4 4"
              strokeOpacity={0.8}
              strokeWidth={1.5}
              label={{
                value: `90D Low: ₹${lowestEver.toLocaleString('en-IN')}`,
                fill: '#10B981',
                fontSize: 10,
                position: 'insideBottomRight',
                offset: 6,
                fontFamily: 'JetBrains Mono',
              }}
            />

            {/* Reference Line: 90-Day Average */}
            <ReferenceLine
              y={average90Day}
              stroke="#94a3b8"
              strokeDasharray="3 3"
              strokeOpacity={0.5}
              strokeWidth={1}
              label={{
                value: `90D Avg: ₹${average90Day.toLocaleString('en-IN')}`,
                fill: '#94a3b8',
                fontSize: 10,
                position: 'insideTopLeft',
                offset: 8,
                fontFamily: 'JetBrains Mono',
              }}
            />

            <Area
              type="monotone"
              dataKey="price"
              stroke={strokeColor}
              strokeWidth={2.5}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
              activeDot={{
                r: 6,
                fill: strokeColor,
                stroke: '#111216',
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Metric Benchmarks Footer */}
      <div className="grid grid-cols-3 gap-2 pt-4 mt-2 border-t border-white/[0.08]">
        <div className="bg-white/[0.02] rounded-xl p-2.5 border border-white/[0.04]">
          <span className="text-[11px] text-zinc-500 font-medium block">90-Day Lowest</span>
          <span className="font-mono-numbers font-bold text-xs sm:text-sm text-emerald-400">
            ₹{lowestEver.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="bg-white/[0.02] rounded-xl p-2.5 border border-white/[0.04]">
          <span className="text-[11px] text-zinc-500 font-medium block">90-Day Average</span>
          <span className="font-mono-numbers font-bold text-xs sm:text-sm text-zinc-300">
            ₹{average90Day.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="bg-white/[0.02] rounded-xl p-2.5 border border-white/[0.04]">
          <span className="text-[11px] text-zinc-500 font-medium block">90-Day Peak</span>
          <span className="font-mono-numbers font-bold text-xs sm:text-sm text-rose-400">
            ₹{highest90Day.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  )
}

