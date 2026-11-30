import { useSelector } from 'react-redux'
import { selectAllProducts } from '../../app/comparisonSlice'
import { selectSavedAlerts } from '../../app/watchlistSlice'

const crawlers = [
  { store: 'Amazon.in', lastSync: '2 mins ago', latency: '310ms', status: 'Healthy' },
  { store: 'Flipkart', lastSync: '4 mins ago', latency: '420ms', status: 'Healthy' },
  { store: 'Croma', lastSync: '6 mins ago', latency: '280ms', status: 'Healthy' },
  { store: 'Reliance Digital', lastSync: '9 mins ago', latency: '390ms', status: 'Healthy' },
  { store: 'Headphone Zone', lastSync: '11 mins ago', latency: '240ms', status: 'Healthy' },
]

export default function AdminDashboard() {
  const allProducts = useSelector(selectAllProducts)
  const savedAlerts = useSelector(selectSavedAlerts)

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
            Simulated Telemetry
          </span>
          <h1 className="font-sans-display text-3xl sm:text-4xl font-extrabold text-[#0B0B0F] mt-1">
            Admin & Pipeline Health
          </h1>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Products Tracked', value: Object.keys(allProducts).length },
            { label: 'Retailers Monitored', value: 6 },
            { label: 'Price Checks Today', value: '847' },
            { label: 'Active User Alerts', value: savedAlerts.length },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-3xl p-5 border border-black/[0.08]">
              <div className="text-xs font-semibold text-[#787887]">{stat.label}</div>
              <div className="font-mono-numbers text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] mt-1">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl overflow-hidden border border-black/[0.08]">
          <div className="px-6 py-4 border-b border-black/[0.06] font-sans-display font-bold text-base text-[#0B0B0F]">
            Retailer Crawler Status (Demo)
          </div>
          <div className="divide-y divide-black/[0.06]">
            {crawlers.map((row) => (
              <div key={row.store} className="px-6 py-4 flex items-center justify-between text-sm">
                <div className="font-semibold text-[#0B0B0F]">{row.store}</div>
                <div className="flex items-center gap-6 text-xs text-[#787887]">
                  <span className="hidden sm:inline">{row.lastSync}</span>
                  <span className="font-mono-numbers">{row.latency}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#059669]">
                    <span className="pulse-dot" />
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
