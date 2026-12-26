import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/site/json-ld'
import { PageShell } from '@/components/site/page-shell'
import { PavilionExample } from '@/components/site/pavilion-example'
import { absoluteUrl, createPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

const path = '/digital-experiences/interactive-pavilion-exhibits'
const title = 'Interactive pavilion exhibits'
const description = 'See photographed and filmed pavilion exhibits: Digital Kathputli, a wind turbine model and a push-to-learn screen, with practical exhibit design lessons.'
const image = '/assets/pavilion/detail.webp'

export const metadata: Metadata = createPageMetadata({
  title: 'Interactive Pavilion Exhibits — Project Showcase',
  description,
  path,
  image,
  imageSize: { width: 1200, height: 900 },
  imageAlt: 'A themed exhibition pavilion with a raised walkway and illustrated entrance',
  type: 'article',
  keywords: ['interactive pavilion exhibits', 'digital kathputli', 'interactive cultural exhibition', 'push to learn display'],
})

const exhibits = [
  'state-pavilion-planning',
  'government-exhibitions',
  'interactive-exhibition-displays',
  'interactive-exhibition-solutions',
  'push-and-learn-display',
]

const checks = [
  ['Choose a clear visitor action', 'Decide whether the visitor should watch, press a control or explore a physical model. Make the first action obvious without relying on staff explanations.'],
  ['Preserve the visual story', 'Use the surrounding scenic panels, display frame and screen content to communicate the same subject. Test the transition from physical artwork to digital information.'],
  ['Plan for simultaneous visitors', 'Simulate one person using the station while others pass behind them. Mark the queue area, confirm unobstructed sightlines and allow access to controls.'],
  ['Prepare for show-day operation', 'Confirm power and equipment access; rehearse restarting the display after a power interruption. Check content legibility in venue lighting and provide an offline fallback.'],
]

export default function InteractivePavilionExhibitsPage() {
  return (
    <PageShell breadcrumbTitle={title}>
      <JsonLd data={[
        getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Work', path: '/digital-experiences' },
          { name: title, path },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: title,
          description,
          url: absoluteUrl(path),
          image: absoluteUrl(image),
          publisher: { '@id': absoluteUrl('/#organization') },
          inLanguage: 'en',
        },
      ]} />
      <article className="content-grid section-padding pb-24">
        <header className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d4af37]">Portfolio · Exhibit design</p>
          <h1 className="mt-4 text-[clamp(2.5rem,6vw,5rem)] font-bold leading-tight tracking-tight">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">How can a pavilion tell a cultural and educational story through physical scenery and digital exhibits? These photographs and silent clips show a themed pavilion with Digital Kathputli puppetry, a wind turbine model and a button-operated information screen.</p>
          <p className="mt-4 max-w-3xl leading-relaxed">The display uses illustrated surroundings to introduce each topic and gives visitors distinct ways to engage. Event date, venue, client, attendance and measured outcomes are not documented here; the observations below focus on what the media show and practical considerations for similar installations.</p>
        </header>
        <section className="mt-12" aria-labelledby="exhibit-media">
          <h2 id="exhibit-media" className="text-3xl font-semibold">The pavilion in photographs and film</h2>
          {exhibits.map(slug => <PavilionExample key={slug} slug={slug} showCaseStudyLink={false} />)}
        </section>
        <section className="mx-auto mt-12 max-w-5xl" aria-labelledby="exhibit-checks">
          <h2 id="exhibit-checks" className="text-3xl font-semibold">Four design checks for a similar installation</h2>
          <dl className="mt-6 grid gap-4 md:grid-cols-2">
            {checks.map(([name, note]) => <div key={name} className="rounded-2xl border border-current/20 p-6"><dt className="text-xl font-semibold">{name}</dt><dd className="mt-3 leading-relaxed">{note}</dd></div>)}
          </dl>
          <p className="mt-6 leading-relaxed">Build these checks into the <Link href="/resources/exhibition-checklist" className="underline">exhibition planning checklist</Link> and share the <Link href="/resources/stall-design-brief" className="underline">stall design brief</Link> with your production partners before installation.</p>
        </section>
        <section className="mx-auto mt-12 max-w-5xl" aria-labelledby="pavilion-measurement">
          <h2 id="pavilion-measurement" className="text-3xl font-semibold">How to document visitor engagement</h2>
          <p className="mt-4 leading-relaxed">Use three separate records for a similar pavilion: observed entries at the walkway, completed interactions at each digital station, and operational issues such as a reset or instructions needed. Do not count a visitor watching the puppet scene as a completed touchscreen interaction. Agree on observation intervals and definitions with the organiser before data collection.</p>
          <p className="mt-4 leading-relaxed">For future projects, see <Link href="/dubai/exhibition-visitor-tracking" className="underline">Dubai exhibition visitor tracking</Link>, <Link href="/dubai/digital-pavilion-solutions" className="underline">digital pavilion design for Dubai</Link> and <Link href="/usa/trade-show-technology" className="underline">US trade show technology</Link>. These guides adapt the design considerations to each market; they are not claims of a local deployment.</p>
        </section>
        <section className="mx-auto mt-12 max-w-5xl rounded-3xl border border-current/20 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">Plan an interactive pavilion</h2>
          <p className="mt-3 leading-relaxed">Nebuloid Tech Studio develops interactive experiences for exhibitions and visitor spaces. Explore <Link href="/event-solutions/state-pavilion-planning" className="underline">state pavilion planning</Link> or <Link href="/experiences/push-and-learn-display" className="underline">push-to-learn displays</Link>.</p>
          <Link href="/contact" className="mt-5 inline-block rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-[#090909]">Discuss your exhibit</Link>
        </section>
      </article>
    </PageShell>
  )
}
