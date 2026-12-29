'use client'
import { useEffect, useState } from 'react'
import { areas, flagships, jobHighlights, projects, slug, type Area } from '../data/content'
import { Fighter, Raider, type FighterName } from './aircraft'

const wingmen: (FighterName | 'B-21')[] = ['F-35', 'F-47', 'F/A-XX', 'B-21', 'B-1', 'F-15EX']
const LOCK_MS = 3500
const SHOWN = 3 // the rest are behind a "more" link, so the panel keeps its size

const proof = [...jobHighlights, ...[...flagships, ...projects].map((p) => ({ name: p.name, href: `#${slug(p.name)}`, areas: p.areas }))]
const proofOf = (area: Area) => proof.filter((p) => p.areas.includes(area))

// evenly spaced round the scope, whatever the number of areas
function position(i: number) {
  const angle = ((i / areas.length) * 360 - 120) * (Math.PI / 180)
  return { left: `${(50 + 37 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 37 * Math.sin(angle)).toFixed(2)}%` }
}

// radar scope in the hero: Suraj is the F-22 in the centre, the contacts are what he is good at
export default function Radar() {
  const [locked, setLocked] = useState(0)
  const [manual, setManual] = useState(false)
  const area = areas[locked]
  const evidence = proofOf(area.name)

  // go round the scope once, then rest; choosing a contact stops it
  useEffect(() => {
    if (manual || locked === areas.length - 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setLocked(locked + 1), LOCK_MS)
    return () => clearTimeout(timer)
  }, [locked, manual])

  return (
    <div className="mx-auto w-full max-w-[23rem]">
      <p className="mb-3 text-center text-sm text-mist">What I am good at. <span className="text-hud">Pick one to see the proof.</span></p>

      <div role="group" aria-label="What I am good at" className="relative aspect-square">
        <div className="scope absolute inset-0 rounded-full" />
        <div className="sweep pointer-events-none absolute inset-0 rounded-full" />
        <Fighter name="F-22" className="absolute left-1/2 top-1/2 h-[30%] -translate-x-1/2 -translate-y-1/2 text-ink" />

        {areas.map((a, i) => {
          const aircraft = wingmen[i % wingmen.length]
          return (
            <button
              key={a.name}
              type="button"
              aria-pressed={i === locked}
              onClick={() => {
                setManual(true)
                setLocked(i)
              }}
              style={position(i)}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 p-1 text-hud hover:text-ink aria-pressed:text-burner"
            >
              <span className="flex h-10 w-12 items-center justify-center">
                {aircraft === 'B-21' ? <Raider className="w-10" /> : <Fighter name={aircraft} className="h-9" />}
              </span>
              <span className="whitespace-nowrap bg-void/80 px-1 font-mono text-[11px] font-medium">{a.name}</span>
            </button>
          )
        })}
      </div>

      <div aria-live={manual ? 'polite' : 'off'} className="mt-4 min-h-[9.75rem] border-l-2 border-burner bg-panel px-5 py-4">
        <p className="font-display text-lg font-bold">{area.name}</p>
        <p className="mt-1 text-sm text-mist">{area.text}</p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-hud">
          {evidence.slice(0, SHOWN).map((p) => (
            <li key={p.name}>
              <a href={p.href} className="hover:underline">{p.name} →</a>
            </li>
          ))}
          {evidence.length > SHOWN && (
            <li>
              <a href="#more-work" className="text-mist hover:underline">+{evidence.length - SHOWN} more</a>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
