import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Chakra_Petch } from 'next/font/google'
import './globals.css'
import Nav from './components/nav'
import { Fighter, Raider, type FighterName } from './components/aircraft'
import { profile } from './data/content'

const sans = localFont({ src: './fonts/GeistVF.woff', variable: '--font-sans', weight: '100 900' })
const mono = localFont({ src: './fonts/GeistMonoVF.woff', variable: '--font-mono', weight: '100 900' })
const display = Chakra_Petch({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display' })

const title = `${profile.name} — Backend Engineer (Spring Boot, Node.js)`
const description =
  'Suraj Kumar Jha is a backend software engineer (SDE-1) building distributed systems with Java, Spring Boot, Node.js and AWS. Creator of Seokdo.'

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description,
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: profile.name, type: 'profile', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title, description, creator: '@Surajkumar_747' },
}

export const viewport: Viewport = { themeColor: '#07090b' }

// tells search engines who this page is about, and which other profiles are the same person
const person = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: profile.name,
    url: profile.url,
    image: `${profile.url}/myImage.jpg`,
    jobTitle: 'Software Development Engineer',
    worksFor: { '@type': 'Organization', name: 'Mogi I/O' },
    address: { '@type': 'PostalAddress', addressLocality: 'Faridabad', addressRegion: 'Haryana', addressCountry: 'IN' },
    knowsAbout: ['Distributed systems', 'Spring Boot', 'Java', 'Node.js', 'AWS', 'Apache Kafka'],
    sameAs: [profile.github, profile.linkedin, profile.x],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} ${display.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Nav />
        {children}
        <footer className="mt-28 overflow-hidden border-t border-edge py-12">
          {/* formation: the B-21 leads with the B-1 behind it, fighters on the wings and an F-15EX at each tip */}
          <div className="flyby shell flex items-start justify-center gap-2 text-mist/80 sm:gap-8">
            {(['F-15EX', 'F-35', 'F-22'] satisfies FighterName[]).map((name, i) => (
              <Fighter key={name} name={name} className={`w-8 sm:w-14 ${['mt-24', 'mt-16', 'mt-8'][i]}`} />
            ))}
            <div className="flex flex-col items-center gap-4">
              <Raider className="w-24 text-edge sm:w-56" />
              <Fighter name="B-1" className="w-14 sm:w-24" />
            </div>
            {(['F-47', 'F/A-XX', 'F-15EX'] satisfies FighterName[]).map((name, i) => (
              <Fighter key={name} name={name} className={`w-8 sm:w-14 ${['mt-8', 'mt-16', 'mt-24'][i]}`} />
            ))}
          </div>
          <p className="hud-label mt-8 text-center">© {new Date().getFullYear()} {profile.name}</p>
        </footer>
      </body>
    </html>
  )
}
