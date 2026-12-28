import Image from 'next/image'
import { flagships, projects, profile, slug, type Link } from '../data/content'
import { Fighter, fighterNames } from './aircraft'
import Section from './section'

function Links({ links, name }: { links: Link[]; name: string }) {
  return (
    <div className="flex flex-wrap gap-5">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${name}: ${l.label}`} className="hud-label text-hud hover:underline">
          {l.label} ↗
        </a>
      ))}
    </div>
  )
}

export default function Work() {
  return (
    <Section
      id="work"
      eyebrow="Mission log"
      title="Selected work"
      intro="Backend systems first: what happens on retries, crashes and duplicate requests."
    >
      <div className="space-y-8">
        {flagships.map((p, n) => (
          <article key={p.name} id={slug(p.name)} className="panel relative scroll-mt-24 overflow-hidden p-6 sm:p-9">
            <Fighter name={fighterNames[n % fighterNames.length]} className="absolute -right-10 -top-6 hidden w-64 rotate-[35deg] text-edge md:block" />

            <div className="relative">
              <p className="hud-label text-burner">{p.code}</p>
              <h3 className="mt-1 font-display text-3xl font-bold uppercase sm:text-4xl">{p.name}</h3>
              <p className="mt-1 font-medium text-hud">{p.kind}</p>
              <p className="mt-5 max-w-3xl text-lg">{p.summary}</p>

              {/* flight path: waypoints on a line, vertical on phones */}
              <ol aria-label="How it flows" className="mt-8 grid border-l border-hud/60 md:auto-cols-fr md:grid-flow-col md:border-l-0">
                {p.flow.map((step) => (
                  <li key={step} className="relative py-2 pl-5 font-mono text-sm md:border-t md:border-hud/60 md:py-0 md:pl-0 md:pr-4 md:pt-4">
                    <span aria-hidden="true" className="absolute -left-[5px] top-4 h-2.5 w-2.5 rotate-45 border border-hud bg-panel md:-top-[5px] md:left-0" />
                    {step}
                  </li>
                ))}
              </ol>

              <div className={`mt-8 grid gap-8 ${p.image ? 'lg:grid-cols-2' : ''}`}>
                <ul className={`grid content-start gap-x-8 gap-y-3 text-mist ${p.image ? '' : 'md:grid-cols-2'}`}>
                  {p.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-hud" />
                      {point}
                    </li>
                  ))}
                </ul>
                {p.image && (
                  <Image src={p.image} alt={`${p.name} screenshot`} width={960} height={431} className="facet w-full" />
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-edge pt-5">
                <p className="font-mono text-xs leading-relaxed text-mist">{p.stack.join(' · ')}</p>
                <Links links={p.links} name={p.name} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 id="more-work" className="mt-16 scroll-mt-24 font-display text-xl font-semibold uppercase">More sorties</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.name} id={slug(p.name)} className="panel flex scroll-mt-24 flex-col p-5">
            {p.image && (
              <Image src={p.image} alt={`${p.name} screenshot`} width={640} height={288} className="mb-4 aspect-[20/9] w-full border border-edge object-cover object-top" />
            )}
            <h4 className="font-display text-lg font-semibold uppercase">{p.name}</h4>
            <p className="mt-2 text-sm text-mist">{p.summary}</p>
            <p className="mt-3 font-mono text-xs text-mist">{p.stack}</p>
            <div className="mt-auto pt-4">
              <Links links={p.links} name={p.name} />
            </div>
          </article>
        ))}
      </div>

      <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="btn btn-ghost mt-8">
        All repositories ↗
      </a>
    </Section>
  )
}
