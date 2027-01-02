import Reveal from './Reveal.jsx'

export default function Section({ id, eyebrow, title, subtitle, alt = false, children }) {
  return (
    <section id={id} className="chapter">
      <div className="wrap">
        <Reveal className="heading">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent2">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title.split(" ").slice(0,-1).join(" ")} <em>{title.split(" ").at(-1)}</em></h2>
          {subtitle && <p className="mt-3 max-w-2xl text-muted">{subtitle}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
