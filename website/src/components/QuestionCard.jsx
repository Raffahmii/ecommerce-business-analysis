import { motion, useReducedMotion } from 'motion/react'
import { TrendingUp, Users, Settings2, ArrowRight } from 'lucide-react'

const iconMap = {
  sales: TrendingUp,
  customer: Users,
  optimization: Settings2,
}

export default function QuestionCard({ item, index, href = '#analisis' }) {
  const reduce = useReducedMotion()
  const Icon = iconMap[item.id] || TrendingUp

  return (
    <motion.a
      href={href}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:border-brand-300 hover:shadow-lg"
    >
      {/* Ornamen sudut */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 rounded-bl-[4rem] opacity-60 group-hover:bg-brand-100 transition-colors pointer-events-none" />

      <div className="relative">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-100 text-brand-800 group-hover:bg-brand-700 group-hover:text-white transition-all duration-300 group-hover:scale-110">
          <Icon size={20} />
        </div>

        <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
        <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{item.desc}</p>

        <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
          Lihat analisis
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.a>
  )
}