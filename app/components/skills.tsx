import { skills } from '../data/content'
import Section from './section'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Loadout" title="Skills">
      <dl className="panel divide-y divide-edge">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-3 p-5 sm:grid-cols-[14rem_1fr] sm:items-center sm:px-8">
            <dt className="hud-label">{s.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="chip">{i}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
