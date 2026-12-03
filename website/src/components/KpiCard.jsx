import { motion, useReducedMotion } from 'motion/react'
import CountUp from './CountUp'

export default function KpiCard({ item, index = 0 }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="relative rounded-2xl bg-gradient-to-br from-brand-50 to-white border border-line p-4 sm:p-5 overflow-hidden group hover:border-brand-300 transition-colors flex flex-col justify-between"
    >
      <div
        aria-hidden
        className="absolute -top-4 -right-4 w-20 h-20 bg-brand-100 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-500 pointer-events-none"
      />
      
      <div className="relative z-10">
        <p className="text-[10px] sm:text-xs uppercase tracking-wider text-muted font-semibold line-clamp-2">
          {item.label}
        </p>
        
        {/* Bagian angka: pakai flex-row & tabular-nums biar rapi */}
        <div className="mt-2 text-xl sm:text-2xl lg:text-[1.6rem] font-extrabold text-brand-800 flex items-baseline gap-0.5 whitespace-nowrap overflow-hidden">
          {item.prefix && <span className="text-base sm:text-lg mr-0.5">{item.prefix}</span>}
          <CountUp
            value={item.value}
            decimals={item.decimals || 0}
            suffix={item.suffix || ''}
            className="tracking-tight"
          />
        </div>
        
        {item.note && (
          <p className="mt-1 text-[10px] sm:text-[11px] text-muted leading-tight line-clamp-2">
            {item.note}
          </p>
        )}
      </div>
    </motion.div>
  )
}