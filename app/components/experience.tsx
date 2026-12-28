import Image from 'next/image'
import Section from './section'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Flight record" title="Experience & education">
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <article className="panel p-6 sm:p-8">
            <p className="hud-label text-burner">Oct 2025 – Present</p>
            <h3 className="mt-2 font-display text-xl font-semibold uppercase">Software Development Engineer (SDE-1)</h3>
            <p className="text-sm text-mist">Mogi I/O · Saket, New Delhi</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-mist marker:text-hud">
              <li>Designed an asynchronous notification pipeline with Node.js, Amazon SQS, Redis, MongoDB and OneSignal that processes 100K+ subscribers in concurrent batches.</li>
              <li>Re-engineered DynamoDB activity log retrieval from full-table Scans to Query-based access with server-side pagination, cutting read capacity, data transfer and API latency.</li>
              <li>Cut database round trips by ~96% in bulk coupon creation: one API call and at most 4 DynamoDB batch writes for up to 100 coupons.</li>
              <li>Architected and delivered the Coming Soon / Notify Me feature end to end across Node.js, Angular and React Native.</li>
              <li>Independently delivered shoppable video across Angular, Node.js and React Native, with MongoDB analytics for impressions, clicks and engagement.</li>
            </ul>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="hud-label text-burner">May 2024 – Sep 2024</p>
            <h3 className="mt-2 font-display text-xl font-semibold uppercase">Full Stack Developer (Intern)</h3>
            <p className="text-sm text-mist">Optimus · Tangerang, Indonesia</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-mist marker:text-hud">
              <li>Owned the Next.js frontend of a web application and implemented role-based access control end to end, in both backend APIs and frontend.</li>
              <li>Improved frontend performance with image optimisation, lazy loading, SSR, SSG and by trimming unnecessary components.</li>
            </ul>
            <Image src="/BumbleBee.png" alt="BumbleBee construction app screenshot" width={960} height={434} className="mt-6 w-full border border-edge" />
          </article>
        </div>

        <article className="panel self-start p-6 sm:p-8">
          <p className="hud-label text-burner">2022 – 2025</p>
          <h3 className="mt-2 font-display text-xl font-semibold uppercase">Bachelor of Computer Applications</h3>
          <p className="text-sm text-mist">Indira Gandhi National Open University (IGNOU)</p>
          <hr className="my-6 border-edge" />
          <p className="hud-label text-burner">2020 – 2022</p>
          <h3 className="mt-2 font-display text-lg font-semibold uppercase">Intermediate</h3>
          <p className="text-sm text-mist">Govt. Boys Sr. Sec. School (Tikona Park)</p>
        </article>
      </div>
    </Section>
  )
}
