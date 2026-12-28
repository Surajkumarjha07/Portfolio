export default function Section({ id, eyebrow, title, intro, children }: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="shell scroll-mt-20 pt-28">
      <p className="hud-label text-hud">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold uppercase sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-mist">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  )
}
