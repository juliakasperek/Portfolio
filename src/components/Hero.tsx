import { useRef } from 'react'
import { motion } from 'motion/react'
import { img, profile } from '../data'

const rise = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.1, type: 'spring' as const, stiffness: 110, damping: 16 },
  }),
}

// Little stickers visitors can grab and toss around the hero.
const stickers = [
  { text: '</> code', className: 'bg-ink text-cream -top-5 -left-2 sm:-left-10 -rotate-6' },
  { text: '🇵🇱 → 🇨🇦', className: 'bg-paper -bottom-5 -left-2 sm:-left-12 rotate-3' },
  { text: '4th year CS', className: 'bg-blush top-1/3 -right-2 sm:-right-10 rotate-6' },
]

export default function Hero() {
  const area = useRef<HTMLDivElement>(null)

  return (
    <section id="home" className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-14 px-5 pt-32 pb-20 md:grid-cols-[1.15fr_1fr] md:pt-28">
      {/* background blobs */}

      <motion.div initial="hidden" animate="show">
        <motion.span custom={0} variants={rise} className="pill bg-paper">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose" />
          </span>
          {profile.status}
        </motion.span>

        <motion.h1 custom={1} variants={rise} className="mt-8">
          <span className="flourish block text-7xl leading-none text-mauve sm:text-8xl lg:text-9xl">Julia</span>
          <span className="headline -mt-1 block text-6xl text-ink sm:text-7xl lg:text-8xl">Kasperek</span>
        </motion.h1>

        <motion.p custom={2} variants={rise} className="mt-6 flex items-center gap-3 font-display text-lg font-medium tracking-[0.25em] text-ink-soft uppercase sm:text-xl">
          <span aria-hidden className="h-px w-10 bg-rose" />
          {profile.role} @ Western University
        </motion.p>

        <motion.p custom={3} variants={rise} className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
          {profile.bio}
        </motion.p>

        <motion.div custom={4} variants={rise} className="mt-9 flex flex-wrap gap-4">
          <a href="#projects" className="btn border-ink bg-ink text-cream hover:border-mauve hover:bg-mauve">
            See my work <span aria-hidden>→</span>
          </a>
          <a href="#contact" className="btn">
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        ref={area}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 90, damping: 14 }}
        className="relative mx-auto w-full max-w-sm"
      >
        {/* spinning badge */}
        <div className="absolute -top-12 -right-1 z-20 h-24 w-24 sm:-right-10 sm:h-28 sm:w-28" aria-hidden>
          <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
            <defs>
              <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
            </defs>
            <circle cx="50" cy="50" r="48" fill="#2B2327" />
            <text fontFamily="Oswald, sans-serif" fontSize="11" fontWeight="500" fill="#F1D9E1" letterSpacing="2.2">
              <textPath href="#circle">OPEN TO WORK ✦ OPEN TO WORK ✦</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 grid place-items-center text-3xl">✨</span>
        </div>

        {/* rose block peeking out behind the photo */}
        <div aria-hidden className="absolute -right-5 -bottom-5 h-full w-full bg-rose sm:-right-8 sm:-bottom-8" />
        <div className="card relative overflow-hidden rounded-none p-3 shadow-pop-lg">
          <img
            src={img('profile.jpg')}
            alt="Portrait of Julia Kasperek"
            className="aspect-[4/5] w-full object-cover object-[50%_30%]"
            width={800}
            height={1000}
          />
          <p className="px-1 pt-3 pb-1 text-xs font-semibold tracking-[0.25em] uppercase">📍 {profile.location}</p>
        </div>

        {stickers.map((s) => (
          <motion.span
            key={s.text}
            drag
            dragConstraints={area}
            dragElastic={0.4}
            whileDrag={{ scale: 1.15, cursor: 'grabbing' }}
            whileHover={{ scale: 1.08 }}
            className={`pill absolute z-10 cursor-grab touch-none px-4 py-2 shadow-pop-sm select-none ${s.className}`}
          >
            {s.text}
          </motion.span>
        ))}
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { repeat: Infinity, duration: 1.6 } }}
        className="print:!hidden absolute bottom-6 left-1/2 hidden h-12 w-12 -translate-x-1/2 place-items-center rounded-full border border-ink/20 text-xl md:grid"
      >
        ↓
      </motion.a>
    </section>
  )
}
