import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check } from 'lucide-react'
import { MarketEvidence } from '@/components/site/authority-evidence'
import { PageShell } from '@/components/site/page-shell'
import { JsonLd } from '@/components/site/json-ld'
import { marketPages, markets, type Market } from '@/lib/market-pages'
import { createPageMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from '@/lib/seo'

function getPage(market: Market, slug: string) {
  return marketPages.find(item => item.market === market && item.slug === slug) ?? notFound()
}

export function marketMetadata(market: Market, slug: string) {
  const page = getPage(market, slug)
  return createPageMetadata({
    title: page.title, description: page.intro, image: page.image, path: `/${market}/${slug}`,
  })
}

export function MarketDetail({ market, slug }: { market: Market; slug: string }) {
  const hub = '/' + market
  const page = getPage(market, slug)
  const contact = '/contact?market=' + market
  const related = getPage(market, page.related)
  const moreGuides = marketPages.filter(item =>
    item.market === market && item.steps && item.related === slug && item.slug !== related.slug
  )
  const links = [
    ...(page.resource ? [page.resource] : []),
    ...moreGuides.map(item => ({ label: item.title, href: hub + '/' + item.slug })),
    { label: related.title, href: hub + '/' + related.slug },
    { label: 'Browse our digital projects', href: '/digital-experiences' },
  ]

  return (
    <PageShell>
      <JsonLd data={[
        getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Event solutions', path: '/event-solutions' },
          { name: page.title, path: `${hub}/${page.slug}` },
        ]),
        getFaqSchema([{ question: page.question, answer: page.answer }]),
        ...(!page.source && !page.steps ? [
          getServiceSchema({ name: page.title, description: page.intro, path: hub + '/' + page.slug, image: page.image, areaServed: [markets[market]] }),
        ] : []),
      ]} />
      <article className="content-grid px-6 pb-28 pt-4 sm:px-24">
        <Link href={`/event-solutions#${market}`} className="inline-block py-3 text-sm hover:underline">← All event solutions</Link>
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d4af37]">{markets[market]} · {page.source ? 'Independent exhibitor guide' : 'Event technology'}</p>
            <h1 className="mt-5 text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[1.06] tracking-tight [overflow-wrap:anywhere]">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">{page.intro}</p>
            <Link href={contact} className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#d4af37] px-6 py-4 font-semibold text-black hover:underline">
              Discuss your event <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image priority src={page.image} alt={page.imageAlt ?? ''} fill className="object-cover" sizes="(min-width: 1024px) 46vw, 90vw" />
          </div>
        </div>
        <div className="mt-14 grid gap-10 border-t border-white/20 pt-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{page.heading}</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{page.example}</p>
            {page.steps && (
              <ol className="mt-8 divide-y divide-current/20 border-y border-current/20">
                {page.steps.map((step, index) => (
                  <li key={step.name} className="flex gap-4 py-5">
                    <span className="font-mono text-sm pt-1" aria-hidden>0{index + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{step.name}</h3>
                      <p className="mt-2 max-w-prose leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            {page.source && (
              <p className="mt-4 text-sm leading-relaxed">
                Independent planning suggestions from Nebuloid. We are unaffiliated with the organiser.{' '}
                <a className="underline" href={page.source}>Check official dates and venue</a>
              </p>
            )}
            <p className="mt-6 max-w-prose leading-relaxed">
              {market === 'india'
                ? 'Share the city, venue access hours and equipment available on site so Nebuloid can scope the software and agree who will handle setup.'
                : <>Our team in India develops the software. Include your local partner for hardware, installation and on-site operation when planning a {markets[market]} project.</>}
            </p>
            <h2 className="mt-10 text-2xl font-semibold tracking-tight">{page.question}</h2>
            <p className="mt-4 max-w-prose leading-relaxed">{page.answer}</p>
          </div>
          <aside className="self-start rounded-2xl border border-white/20 p-6 md:p-8">
            <h2 className="text-xl font-semibold">What to include in your brief</h2>
            <ul className="my-6 space-y-4">
              {page.brief.map((item) => (
                <li key={item} className="flex gap-3"><Check size={18} aria-hidden className="mt-1 shrink-0" />{item}</li>
              ))}
            </ul>
            <Link className="inline-block py-2 font-semibold underline underline-offset-4" href={contact}>Send your brief</Link>
          </aside>
        </div>
        <MarketEvidence market={market} slug={slug} />
        <h2 className="mb-4 mt-16 text-2xl font-semibold">Explore more ideas</h2>
        {links.map(({ label, href }) => (
          <Link key={href} href={href} className="flex items-center justify-between gap-4 border-t border-white/15 py-5 hover:underline">
            {label}<ArrowUpRight aria-hidden className="shrink-0" size={20} />
          </Link>
        ))}
      </article>
    </PageShell>
  )
}
