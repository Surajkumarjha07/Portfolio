import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Chakra_Petch } from 'next/font/google'
import './globals.css'
import Nav from './components/nav'
import { Fighter, Raider, type FighterName } from './components/aircraft'
import { profile } from './data/content'

const sans = localFont({ src: './fonts/GeistVF.woff', variable: '--font-sans', weight: '100 900' })
const mono = localFont({ src: './fonts/GeistMonoVF.woff', variable: '--font-mono', weight: '100 900' })
const display = Chakra_Petch({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display' })

const title = `${profile.name} — ${profile.role}`
const description =
  'Backend engineer building reliable distributed systems with Java, Spring Boot and Node.js. Creator of Seokdo, an idempotency library for Spring Boot.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} ${display.variable} antialiased`}>
        <Nav />
        {children}
        <footer className="mt-28 overflow-hidden border-t border-edge py-12">
          {/* formation: B-21 in the middle, fighters on its wings */}
          <div className="flyby shell flex items-start justify-center gap-3 text-mist/80 sm:gap-10">
            {(['F-35', 'F-22'] satisfies FighterName[]).map((name, i) => (
              <Fighter key={name} name={name} className={`w-10 sm:w-14 ${i === 0 ? 'mt-16' : 'mt-8'}`} />
            ))}
            <Raider className="w-24 text-edge sm:w-56" />
            {(['F-47', 'F/A-XX'] satisfies FighterName[]).map((name, i) => (
              <Fighter key={name} name={name} className={`w-10 sm:w-14 ${i === 0 ? 'mt-8' : 'mt-16'}`} />
            ))}
          </div>
          <p className="hud-label mt-8 text-center">© {new Date().getFullYear()} {profile.name}</p>
        </footer>
      </body>
    </html>
  )
}
