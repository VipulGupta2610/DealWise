import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  Activity,
  ShieldAlert,
  MessageSquare,
  Briefcase,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Mail,
  Star,
} from 'lucide-react'
import { selectAllProducts } from '../../app/comparisonSlice'
import { selectSavedAlerts, showToast } from '../../app/watchlistSlice'
import {
  selectFeedbackList,
  selectBusinessQueries,
  selectSkuQueue,
  updateFeedbackStatus,
  updateBusinessQueryStatus,
  updateSkuQueueStatus,
} from '../../app/supportSlice'
import { cn } from '../../utils/cn'

const initialCrawlers = [
  { store: 'Amazon.in', lastSync: '2 mins ago', latency: '310ms', status: 'Healthy' },
  { store: 'Flipkart', lastSync: '4 mins ago', latency: '420ms', status: 'Healthy' },
  { store: 'Croma', lastSync: '6 mins ago', latency: '280ms', status: 'Healthy' },
  { store: 'Reliance Digital', lastSync: '9 mins ago', latency: '390ms', status: 'Healthy' },
  { store: 'Headphone Zone', lastSync: '11 mins ago', latency: '240ms', status: 'Healthy' },
]

export default function AdminDashboard() {
  const dispatch = useDispatch()
  const allProducts = useSelector(selectAllProducts)
  const savedAlerts = useSelector(selectSavedAlerts)
  const feedbackList = useSelector(selectFeedbackList)
  const businessQueries = useSelector(selectBusinessQueries)
  const skuQueue = useSelector(selectSkuQueue)

  const [activePage, setActivePage] = useState('overview')
  const [crawlers, setCrawlers] = useState(initialCrawlers)
  const [syncing, setSyncing] = useState(false)

  const handleSyncNow = () => {
    setSyncing(true)
    setTimeout(() => {
      setCrawlers((prev) => prev.map((c) => ({ ...c, lastSync: 'Just now' })))
      setSyncing(false)
      dispatch(showToast({ message: 'All 5 retailer crawlers synced (Demo)', type: 'success' }))
    }, 650)
  }

  const tabs = [
    { id: 'overview', label: 'Pipeline Health', icon: Activity },
    { id: 'moderation', label: `SKU Audit (${skuQueue.length})`, icon: ShieldAlert },
    { id: 'feedback', label: `Feedback (${feedbackList.length})`, icon: MessageSquare },
    { id: 'business', label: `Business Queries (${businessQueries.length})`, icon: Briefcase },
  ]

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
              Admin Console • Demo Telemetry
            </span>
            <h1 className="font-sans-display text-3xl sm:text-4xl font-extrabold text-[#0B0B0F] mt-1">
              Operations & Moderation
            </h1>
          </div>

          <button
            onClick={handleSyncNow}
            disabled={syncing}
            className="btn-primary px-5 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <RefreshCw className={cn('w-4 h-4', syncing && 'animate-spin')} />
            <span>{syncing ? 'Syncing Crawlers...' : 'Trigger Price Sync'}</span>
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Products Tracked', value: Object.keys(allProducts).length },
            { label: 'Active Price Alerts', value: savedAlerts.length },
            { label: 'Feedback Notes', value: feedbackList.length },
            { label: 'Business Inquiries', value: businessQueries.length },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-3xl p-5 border border-black/[0.08]">
              <div className="text-xs font-semibold text-[#787887]">{stat.label}</div>
              <div className="font-mono-numbers text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] mt-1">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Admin Page Switcher */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActivePage(tab.id)}
                className={cn(
                  'shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer',
                  activePage === tab.id
                    ? 'bg-[#0B0B0F] text-white'
                    : 'bg-white text-[#4A4A58] border border-black/[0.08] hover:border-black/20'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* PAGE 1: Pipeline Health */}
        {activePage === 'overview' && (
          <div className="bg-white rounded-3xl overflow-hidden border border-black/[0.08]">
            <div className="px-6 py-4 border-b border-black/[0.06] flex items-center justify-between">
              <span className="font-sans-display font-bold text-base text-[#0B0B0F]">
                Retailer Crawler Status (Demo)
              </span>
              <span className="text-xs font-semibold text-[#059669]">5/5 Operational</span>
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
        )}

        {/* PAGE 2: SKU & Fake-Sale Moderation */}
        {activePage === 'moderation' && (
          <div className="space-y-3">
            {skuQueue.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-black/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F7F6F2] text-[11px] font-bold text-[#0B0B0F]">
                      {item.retailer}
                    </span>
                    <span className="font-mono-numbers text-xs font-semibold text-[#5046E5]">
                      {item.confidence}% confidence
                    </span>
                    <span
                      className={cn(
                        'px-2.5 py-0.5 rounded-full text-[11px] font-bold',
                        item.status === 'Approved'
                          ? 'bg-[#059669]/12 text-[#059669]'
                          : item.status === 'Dismissed'
                          ? 'bg-black/10 text-[#787887]'
                          : 'bg-[#D97706]/12 text-[#B45309]'
                      )}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-sans-display font-bold text-base sm:text-lg text-[#0B0B0F]">
                    {item.productTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A4A58]">{item.reportedIssue}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      dispatch(updateSkuQueueStatus({ id: item.id, status: 'Approved' }))
                      dispatch(showToast({ message: `Approved audit for ${item.retailer}`, type: 'success' }))
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#059669] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => {
                      dispatch(updateSkuQueueStatus({ id: item.id, status: 'Dismissed' }))
                      dispatch(showToast({ message: 'SKU alert dismissed', type: 'info' }))
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F7F6F2] text-[#4A4A58] text-xs font-bold hover:bg-[#EFECE6] cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Dismiss</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGE 3: User Feedback Inbox */}
        {activePage === 'feedback' && (
          <div className="space-y-3">
            {feedbackList.map((fb) => (
              <div
                key={fb.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-black/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#5046E5]/10 text-[#5046E5] text-[11px] font-bold">
                      {fb.category}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: fb.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                      ))}
                    </div>
                    <span className="text-xs text-[#787887]">
                      {fb.name} {fb.email ? `(${fb.email})` : ''} • {fb.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-[#0B0B0F] leading-relaxed">{fb.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {['New', 'Reviewed', 'Resolved'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        dispatch(updateFeedbackStatus({ id: fb.id, status: st }))
                        dispatch(showToast({ message: `Marked as ${st}`, type: 'info' }))
                      }}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer',
                        fb.status === st
                          ? 'bg-[#0B0B0F] text-white border-[#0B0B0F]'
                          : 'bg-[#F7F6F2] text-[#4A4A58] border-black/[0.06]'
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGE 4: Business Queries & Auto-Replies */}
        {activePage === 'business' && (
          <div className="space-y-3">
            {businessQueries.map((q) => (
              <div
                key={q.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-black/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-numbers text-xs font-bold px-2.5 py-0.5 rounded-lg bg-[#F7F6F2] text-[#0B0B0F]">
                      {q.id}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#5046E5]/10 text-[#5046E5] text-[11px] font-bold">
                      {q.inquiryType}
                    </span>
                    {q.autoReplySent && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#059669]/10 text-[#059669] text-[11px] font-bold">
                        Auto-Reply Sent
                      </span>
                    )}
                    <span className="text-xs text-[#787887]">{q.createdAt}</span>
                  </div>

                  <div className="font-sans-display font-bold text-base sm:text-lg text-[#0B0B0F]">
                    {q.company} — <span className="font-medium text-[#4A4A58]">{q.contactName}</span>
                  </div>
                  <p className="text-sm text-[#4A4A58]">{q.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={`mailto:${q.email}?subject=${encodeURIComponent(`Re: ${q.inquiryType} (${q.id})`)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B0B0F] text-white text-xs font-bold hover:bg-[#1E1E28]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </a>
                  {['Pending', 'Replied', 'Archived'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        dispatch(updateBusinessQueryStatus({ id: q.id, status: st }))
                        dispatch(showToast({ message: `Query ${q.id} marked ${st}`, type: 'info' }))
                      }}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer',
                        q.status === st
                          ? 'bg-[#5046E5] text-white border-[#5046E5]'
                          : 'bg-[#F7F6F2] text-[#4A4A58] border-black/[0.06]'
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
