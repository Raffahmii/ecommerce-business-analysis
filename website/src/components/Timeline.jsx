import { motion, useReducedMotion } from 'motion/react'
import { CheckCircle2, Clock } from 'lucide-react'

export default function Timeline({ steps = [] }) {
  const reduce = useReducedMotion()

  return (
    <div className="relative">
      {/* Garis horizontal desktop */}
      <div
        aria-hidden
        className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-line"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-brand-400 via-brand-600 to-brand-400 origin-left"
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
      </div>

      {/* Garis vertikal mobile */}
      <div
        aria-hidden
        className="md:hidden absolute left-5 top-2 bottom-2 w-0.5 bg-line"
      />

      <ol className="relative grid grid-cols-1 md:grid-cols-7 gap-6 md:gap-2">
        {steps.map((s, i) => (
          <motion.li
            key={s.step}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
            className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-3"
          >
            {/* Dot */}
            <div className="relative shrink-0">
              <span
                className={`relative grid place-items-center w-10 h-10 rounded-full text-xs font-bold ring-4 ring-white z-10 ${
                  s.pending
                    ? 'bg-brand-50 text-muted border border-dashed border-brand-300'
                    : 'bg-brand-700 text-white'
                }`}
              >
                {s.pending ? <Clock size={16} /> : s.step}
              </span>
            </div>

            {/* Teks */}
            <div className="md:text-center md:px-1 min-w-0">
              <p
                className={`text-sm font-semibold ${
                  s.pending ? 'text-muted' : 'text-ink'
                }`}
              >
                {s.title}
              </p>
              <p className="text-[11px] text-muted mt-0.5">{s.note}</p>
              {s.pending && (
                <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-semibold text-brand-700">
                  menyusul
                </span>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}