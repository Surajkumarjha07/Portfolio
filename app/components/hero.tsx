import Image from 'next/image'
import { profile } from '../data/content'
import { Raider } from './aircraft'
import Radar from './radar'

const readouts = [
  ['Open source', 'Seokdo on Maven Central'],
  ['Focus', 'Reliable distributed systems'],
  ['Core stack', 'Spring Boot · Node.js · AWS'],
  ['Currently', 'SDE-1 at Mogi I/O'],
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20">
      {/* atmosphere only: a flying wing almost lost against the dark */}
      <Raider glass="#33404b" glassWidth={0.5} className="absolute -left-72 top-24 w-[70rem] max-w-none text-[#121920]" />

      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <div className="facet shrink-0 bg-hud p-px">
              <Image src="/myImage.jpg" alt="Portrait of Suraj Kumar Jha" width={160} height={160} priority className="facet h-20 w-20 object-cover object-top" />
            </div>
            <p className="font-display text-lg font-semibold text-hud">{profile.role}</p>
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-6xl xl:text-7xl">
            Suraj Kumar <span className="text-hud">Jha</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-mist sm:text-xl">
            I build the parts of a system users never see: queues, retries, failure handling and
            payments that stay correct when things break.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#work" className="btn btn-solid">View my work</a>
            <a href={profile.resume} download="Suraj_Kumar_Jha_Resume.pdf" className="btn btn-ghost">Download resume</a>
          </div>

          <ul className="mt-8 flex gap-6">
            {[['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['X', profile.x]].map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="hud-label transition-colors hover:text-hud">
                  {label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Radar />
      </div>

      <dl className="shell relative mt-8 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        {readouts.map(([k, v]) => (
          <div key={k} className="border border-edge bg-panel px-5 py-4">
            <dt className="hud-label">{k}</dt>
            <dd className="mt-1 font-display text-base font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
