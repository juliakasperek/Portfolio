import { useState } from 'react'
import { motion } from 'motion/react'
import { img, profile } from '../data'

const year = new Date().getFullYear()

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { label: 'LinkedIn', handle: profile.linkedinHandle, href: profile.linkedin, color: 'border-cream/30 text-cream' },
    { label: 'GitHub', handle: profile.githubHandle, href: profile.github, color: 'border-cream/30 text-cream' },
  ]

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pt-24 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 90, damping: 15 }}
        className="card relative overflow-hidden border-0 bg-ink p-8 text-cream shadow-pop-lg sm:p-14"
      >
        {/* black-and-white photo on a rose panel */}
        <div aria-hidden className="absolute top-0 right-0 hidden h-full w-1/4 overflow-hidden bg-rose md:block">
          <img src={img('running.jpg')} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 mix-blend-multiply grayscale" />
        </div>

        <div className="relative max-w-2xl md:max-w-[70%]">
          <span className="text-xs font-semibold tracking-[0.32em] text-rose uppercase">06 — contact</span>
          <h2 className="headline mt-5 text-6xl text-rose sm:text-8xl">
            Let's work together <span className="flourish text-cream">&amp; build something great.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-cream/80">
            I'm open to internship and co-op opportunities. Whether you have a role in mind, a question, or just want to say hi — my inbox is open.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={`mailto:${profile.email}`} className="btn border-rose bg-rose text-ink hover:border-cream hover:bg-cream">
              ✉️ Email me
            </a>
            <button onClick={copy} className="btn border-cream/40 font-sans text-cream normal-case tracking-normal hover:bg-cream hover:text-ink">
              {copied ? '✓ Copied!' : profile.email}
            </button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`pill px-4 py-2 transition-colors hover:border-rose hover:text-rose ${l.color}`}
                >
                  {l.label} <span className="font-mono text-sm opacity-80">@{l.handle}</span> ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <footer className="mt-12 flex flex-col items-center justify-between gap-3 text-xs tracking-[0.2em] text-ink-soft uppercase sm:flex-row">
        <p>© {year} Julia Kasperek</p>
        <p>Built with React, TypeScript & a lot of pink 💖</p>
        <a href="#home" className="font-bold text-ink underline decoration-rose decoration-2 underline-offset-4">
          Back to top ↑
        </a>
      </footer>
    </section>
  )
}
