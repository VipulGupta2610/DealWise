import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import {
  Mail,
  Copy,
  CheckCircle2,
  Send,
  Building2,
  ExternalLink,
  Sparkles,
  Clock,
} from 'lucide-react'
import { submitBusinessQuery } from '../../app/supportSlice'
import { showToast } from '../../app/watchlistSlice'
import { cn } from '../../utils/cn'

const DIRECT_EMAIL = 'partnerships@dealwise.in'

const inquiryTypes = [
  'Zero-Commission Listing',
  'Retailer / Brand Direct Feed',
  'Price Intelligence API',
  'Press & Media',
  'General Business Query',
]

export default function BusinessQueryPage() {
  const dispatch = useDispatch()

  const [company, setCompany] = useState('')
  const [contactName, setContactName] = useState('')
  const [email, setEmail] = useState('')
  const [inquiryType, setInquiryType] = useState('Zero-Commission Listing')
  const [message, setMessage] = useState('')
  const [receipt, setReceipt] = useState(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL)
    } catch {
      // ignore
    }
    dispatch(showToast({ message: `Copied ${DIRECT_EMAIL} to clipboard`, type: 'success' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!company.trim() || !email.trim() || !message.trim()) return

    const ticketId = `DW-BIZ-${Math.floor(1000 + Math.random() * 9000)}`
    const payload = {
      id: ticketId,
      company: company.trim(),
      contactName: contactName.trim() || company.trim(),
      email: email.trim(),
      inquiryType,
      message: message.trim(),
    }

    dispatch(submitBusinessQuery(payload))
    setReceipt(payload)
    dispatch(
      showToast({
        message: `Inquiry ${ticketId} logged & automated confirmation generated`,
        type: 'success',
      })
    )
  }

  const mailtoHref = `mailto:${DIRECT_EMAIL}?subject=${encodeURIComponent(
    `[DealWise Business] ${inquiryType}${company ? ` — ${company}` : ''}`
  )}&body=${encodeURIComponent(
    `Hi DealWise Team,\n\nCompany: ${company || '-'}\nContact: ${contactName || '-'}\nInquiry Type: ${inquiryType}\n\nMessage:\n${message || ''}\n`
  )}`

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mb-12"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
            Partnerships & Direct Contact
          </span>
          <h1 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] mt-2 leading-[1.05]">
            Partner with DealWise.
          </h1>
          <p className="text-base text-[#4A4A58] mt-3 leading-relaxed">
            For brand-direct inventory feeds, zero-commission store onboarding, price-intelligence API access, or press inquiries — email us directly or send an automated inquiry below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Direct Email & Automated SLA Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#0B0B0F] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#10B981]">
                <Mail className="w-3.5 h-3.5" />
                <span>Direct Founder & Partnerships Desk</span>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wider text-white/50 font-semibold">
                  Direct Email
                </div>
                <div className="font-mono-numbers text-lg sm:text-xl font-bold text-white mt-1 break-all">
                  {DIRECT_EMAIL}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0B0B0F] text-xs font-bold hover:bg-white/90 transition-colors"
                >
                  <span>Open Email Client</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Email</span>
                </button>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-2 text-xs text-white/65">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Automated acknowledgment sent immediately on submission</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#A29BFE]" />
                  <span>Typical human response within 24 business hours (IST)</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-black/[0.08] space-y-3">
              <h3 className="font-sans-display font-bold text-base text-[#0B0B0F]">
                Zero-Commission Policy
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4A58] leading-relaxed">
                DealWise never sells top-rank placements. Authorized Indian retailers and D2C brands can list live verified pricing at ₹0 commission.
              </p>
            </div>
          </div>

          {/* Right: Business Inquiry Form + Automated Confirmation Receipt */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-[0_20px_50px_-15px_rgba(11,11,15,0.08)]">
            {receipt ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#059669]/12 text-[#059669] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                      Automated Confirmation Sent (Demo)
                    </div>
                    <h2 className="font-sans-display text-2xl font-extrabold text-[#0B0B0F]">
                      Ticket {receipt.id}
                    </h2>
                  </div>
                </div>

                {/* Simulated Automated Email Receipt */}
                <div className="rounded-2xl bg-[#F7F6F2] border border-black/[0.08] p-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between text-xs text-[#787887] pb-2 border-b border-black/[0.06]">
                    <span>From: DealWise Partnerships &lt;{DIRECT_EMAIL}&gt;</span>
                    <span className="inline-flex items-center gap-1 text-[#5046E5] font-semibold">
                      <Sparkles className="w-3 h-3" /> Auto-Reply
                    </span>
                  </div>
                  <p className="text-[#0B0B0F] font-medium">
                    Hi {receipt.contactName},
                  </p>
                  <p className="text-[#4A4A58] leading-relaxed">
                    Thank you for reaching out on behalf of <strong>{receipt.company}</strong> regarding{' '}
                    <strong>{receipt.inquiryType}</strong>. Your inquiry ({receipt.id}) has been routed to our partnerships desk and logged in the Admin console. We will respond to{' '}
                    <span className="font-mono-numbers text-[#0B0B0F]">{receipt.email}</span> within 24 business hours.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="btn-primary px-6 py-3 text-xs sm:text-sm inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Also Send via Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null)
                      setMessage('')
                    }}
                    className="btn-ghost px-6 py-3 text-xs sm:text-sm cursor-pointer"
                  >
                    Send Another Query
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-sans-display text-xl font-extrabold text-[#0B0B0F]">
                    Send a Business Inquiry
                  </h2>
                  <p className="text-xs text-[#787887] mt-0.5">
                    Generates an instant automated confirmation receipt and routes to Admin Inbox.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#787887] mb-2">
                    Inquiry Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {inquiryTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInquiryType(type)}
                        className={cn(
                          'px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border',
                          inquiryType === type
                            ? 'bg-[#0B0B0F] text-white border-[#0B0B0F]'
                            : 'bg-[#F7F6F2] text-[#4A4A58] border-black/[0.06] hover:border-black/20'
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4A58] mb-1.5">
                      Company / Brand Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Croma Retail"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4A58] mb-1.5">
                      Contact Person
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Karan Kapoor"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A4A58] mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.in"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A4A58] mb-1.5">
                    Message / Proposal *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your store catalog, API use case, or partnership proposal..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5] resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="btn-primary px-7 py-3.5 text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send & Trigger Auto-Reply</span>
                  </button>
                  <a
                    href={mailtoHref}
                    className="btn-ghost px-5 py-3.5 text-sm inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Direct Email</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

