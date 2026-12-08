import type { ReactNode } from 'react'
import { motion } from 'motion/react'

type Props = {
  index: string
  label: string
  title: ReactNode
  accent?: 'rose' | 'petal' | 'mauve' | 'stone'
}

const accents = {
  rose: 'bg-rose',
  petal: 'bg-petal',
  mauve: 'bg-mauve',
  stone: 'bg-stone',
}

export default function SectionTitle({ index, label, title, accent = 'rose' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      className="mb-12"
    >
      <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-ink-soft">
        <span aria-hidden className={`h-2 w-2 rounded-full ${accents[accent]}`} />
        {index} — {label}
        <span aria-hidden className="h-px w-16 bg-ink/20" />
      </span>
      <h2 className="headline mt-5 text-6xl sm:text-7xl md:text-8xl">
        {title}
      </h2>
    </motion.div>
  )
}
