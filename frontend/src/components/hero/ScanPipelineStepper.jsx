import { motion } from 'framer-motion'
import { CheckCircle2, Loader2, Sparkles, AlertCircle } from 'lucide-react'

export default function ScanPipelineStepper({ currentStep, steps }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-2xl mx-auto mt-5 surface-card rounded-2xl p-4 sm:p-5 border border-emerald-500/30 bg-[#111216]/95 backdrop-blur-xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 animate-pulse" />

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Consumer-Advocate Engine Running
          </span>
        </div>
        <span className="font-mono-numbers text-xs text-zinc-400 font-semibold">
          Step {Math.min(currentStep + 1, steps.length)} of {steps.length}
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((step, idx) => {
          const isDone = idx < currentStep
          const isCurrent = idx === currentStep
          const isPending = idx > currentStep

          return (
            <motion.div
              key={idx}
              initial={false}
              animate={{
                opacity: isPending ? 0.35 : 1,
                x: isCurrent ? 4 : 0,
              }}
              className={`flex items-center gap-3 text-xs sm:text-sm py-1.5 px-3 rounded-xl transition-all ${
                isCurrent
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 font-medium'
                  : isDone
                  ? 'text-zinc-300'
                  : 'text-zinc-500'
              }`}
            >
              <div className="shrink-0 flex items-center justify-center">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-zinc-700" />
                )}
              </div>
              <span className="font-mono-numbers text-[11px] sm:text-xs tracking-tight">{step}</span>
            </motion.div>
          )
        })}
      </div>

      {/* Progress bar */}
      <div className="w-full bg-zinc-800/80 rounded-full h-1.5 mt-4 overflow-hidden">
        <motion.div
          className="bg-gradient-to-r from-emerald-500 to-teal-400 h-1.5 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}

