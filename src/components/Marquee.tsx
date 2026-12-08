import { marquee } from '../data'

export default function Marquee() {
  // Items are rendered twice so the strip can loop seamlessly at -50%.
  const items = [...marquee, ...marquee]
  return (
    <div className="relative my-8 bg-rose py-4 text-paper" aria-hidden>
      <div className="flex w-max animate-marquee">
        {items.map((t, i) => (
          <span key={i} className="headline flex items-center text-3xl whitespace-nowrap sm:text-4xl">
            <span className="px-6">{t}</span>
            <span className="text-paper/70">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
