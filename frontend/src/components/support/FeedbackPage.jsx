import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { Star, MessageSquarePlus, CheckCircle2, Send, Sparkles } from 'lucide-react'
import { submitFeedback, selectFeedbackList } from '../../app/supportSlice'
import { showToast } from '../../app/watchlistSlice'
import { cn } from '../../utils/cn'

const categories = [
  'Price Accuracy',
  'Fake-Sale Detection',
  'UI / UX',
  'Missing Retailer',
  'Bug Report',
]

export default function FeedbackPage() {
  const dispatch = useDispatch()
  const feedbackList = useSelector(selectFeedbackList)

  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [category, setCategory] = useState('Price Accuracy')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!message.trim()) return

    dispatch(
      submitFeedback({
        name: name.trim() || 'Anonymous Shopper',
        email: email.trim(),
        category,
        rating,
        message: message.trim(),
      })
    )
    setSubmitted(true)
    setMessage('')
    dispatch(showToast({ message: 'Thank you! Your feedback has been logged.', type: 'success' }))
  }

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5046E5]">
            Consumer Voice
          </span>
          <h1 className="font-sans-display text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] mt-2 leading-[1.05]">
            Help us keep Indian retail honest.
          </h1>
          <p className="text-base text-[#4A4A58] mt-3 leading-relaxed">
            Spotted a mismatched bank offer, a missing store, or a fake discount banner we should audit? Send your feedback directly to our product & data team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Feedback Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-[0_20px_50px_-15px_rgba(11,11,15,0.08)]"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#059669]/12 text-[#059669] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-sans-display text-2xl font-extrabold text-[#0B0B0F]">
                  Feedback Received
                </h2>
                <p className="text-sm text-[#4A4A58] max-w-md mx-auto">
                  Your submission is now visible in the Admin Feedback Inbox and helps improve DealWise accuracy for every shopper.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-primary px-6 py-3 text-sm cursor-pointer"
                >
                  Submit Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Star Rating */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#787887] mb-3">
                    Overall Experience
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= (hoverRating || rating)
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(star)}
                          aria-label={`Rate ${star} stars`}
                          className="p-1.5 rounded-xl hover:bg-[#F7F6F2] transition-colors cursor-pointer"
                        >
                          <Star
                            className={cn(
                              'w-7 h-7 transition-colors',
                              active
                                ? 'fill-[#D97706] text-[#D97706]'
                                : 'text-black/15'
                            )}
                          />
                        </button>
                      )
                    })}
                    <span className="ml-2 font-mono-numbers text-sm font-bold text-[#0B0B0F]">
                      {rating}/5
                    </span>
                  </div>
                </div>

                {/* Category Pills */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#787887] mb-2.5">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={cn(
                          'px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border',
                          category === cat
                            ? 'bg-[#0B0B0F] text-white border-[#0B0B0F]'
                            : 'bg-[#F7F6F2] text-[#4A4A58] border-black/[0.06] hover:border-black/20'
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4A58] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Arjun Sharma"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4A58] mb-1.5">
                      Email (optional for follow-up)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A58] mb-1.5">
                    Your Feedback *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what worked, what felt off, or which product/store we should add next..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#F7F6F2] border border-black/[0.08] text-sm text-[#0B0B0F] focus:outline-none focus:border-[#5046E5] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto px-7 py-3.5 text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Feedback</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Recent Community Feedback */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquarePlus className="w-4 h-4 text-[#5046E5]" />
                <h2 className="font-sans-display font-bold text-lg text-[#0B0B0F]">
                  Recent Shopper Notes
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#787887]">
                <Sparkles className="w-3 h-3 text-[#059669]" />
                {feedbackList.length} logged
              </span>
            </div>

            <div className="space-y-3.5">
              {feedbackList.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-5 border border-black/[0.08] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F7F6F2] text-[11px] font-bold text-[#0B0B0F]">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#0B0B0F] leading-relaxed">“{item.message}”</p>
                  <div className="flex items-center justify-between text-xs text-[#787887] pt-1">
                    <span className="font-semibold text-[#4A4A58]">{item.name}</span>
                    <span>
                      {item.createdAt} • {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

