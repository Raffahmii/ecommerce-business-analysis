import { motion, useReducedMotion } from 'motion/react'
import {
  Database,
  CalendarRange,
  Wrench,
  Layers,
  FileOutput,
  Activity,
} from 'lucide-react'

const iconMap = {
  dataset: Database,
  periode: CalendarRange,
  tools: Wrench,
  cakupan: Layers,
  output: FileOutput,
  status: Activity,
}

export default function SummaryCard({ item, index = 0 }) {
  const reduce = useReducedMotion()
  const Icon = iconMap[item.key] || Database

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className="group relative rounded-2xl border border-line bg-white p-5 transition-all hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className="inline-flex w-9 h-9 rounded-lg bg-brand-100 text-brand-800 items-center justify-center group-hover:bg-brand-700 group-hover:text-white transition-all">
          <Icon size={16} />
        </div>
        <span className="text-[10px] uppercase tracking-wider text-muted font-semibold">
          {item.label}
        </span>
      </div>
      <p className="mt-3 text-base font-bold text-ink leading-tight">{item.value}</p>
      {item.note && <p className="mt-1 text-xs text-muted">{item.note}</p>}
    </motion.div>
  )
}