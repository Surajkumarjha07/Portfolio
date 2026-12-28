'use client'
import { useState } from 'react'
import { profile } from '../data/content'
import { Raider } from './aircraft'

const sections = ['work', 'experience', 'skills', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-edge bg-void/85 backdrop-blur">
      <nav className="shell flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3 font-display text-lg font-semibold uppercase tracking-widest">
          <Raider className="w-9 text-hud" />
          {profile.name.split(' ')[0]}
        </a>

        <button className="hud-label md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">
          {open ? 'Close' : 'Menu'}
        </button>

        <ul
          id="menu"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-5 border-b border-edge bg-void px-6 py-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {sections.map((s) => (
            <li key={s}>
              <a href={`#${s}`} onClick={() => setOpen(false)} className="hud-label transition-colors hover:text-hud">
                {s}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} download="Suraj_Kumar_Jha_Resume.pdf" className="btn btn-ghost !py-2">
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
