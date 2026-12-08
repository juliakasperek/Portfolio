import { useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data'
import SectionTitle from './SectionTitle'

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
    { label: 'LinkedIn', href: profile.linkedin, text: `@${profile.linkedinHandle}` },
    { label: 'GitHub', href: profile.github, text: `@${profile.githubHandle}` },
  ]

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pt-24 pb-10">
      <SectionTitle index="06" label="contact" title={<>Get in <span className="flourish text-mauve">touch</span></>} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        className="max-w-2xl"
      >
        <p className="text-lg leading-relaxed text-ink-soft">
          I'm open to internship and co-op opportunities. The best way to reach me is by email.
        </p>

        {/* simple list: email, LinkedIn, GitHub */}
        <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          <li className="flex flex-wrap items-baseline justify-between gap-2 py-4">
            <span className="text-xs font-semibold tracking-[0.25em] text-ink-soft uppercase">Email</span>
            <span className="flex items-baseline gap-4">
              <a href={`mailto:${profile.email}`} className="text-lg font-medium underline decoration-rose decoration-2 underline-offset-4 hover:text-mauve">
                {profile.email}
              </a>
              <button onClick={copy} className="text-xs font-semibold tracking-[0.2em] text-ink-soft uppercase hover:text-mauve">
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </span>
          </li>
          {links.map((l) => (
            <li key={l.label} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <span className="text-xs font-semibold tracking-[0.25em] text-ink-soft uppercase">{l.label}</span>
              <a href={l.href} target="_blank" rel="noreferrer" className="text-lg font-medium underline decoration-rose decoration-2 underline-offset-4 hover:text-mauve">
                {l.text} ↗
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      <footer className="mt-20 flex flex-col items-center justify-between gap-3 text-xs tracking-[0.2em] text-ink-soft uppercase sm:flex-row">
        <p>© {year} Julia Kasperek</p>
        <a href="#home" className="font-bold text-ink underline decoration-rose decoration-2 underline-offset-4">
          Back to top ↑
        </a>
      </footer>
    </section>
  )
}
