import { PavilionExample } from '@/components/site/pavilion-example'
import { SponsorshipCalculator } from '@/components/site/sponsorship-calculator'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check } from 'lucide-react'
import { PageShell } from '@/components/site/page-shell'
import { JsonLd } from '@/components/site/json-ld'
import { findSolution, solutions } from '@/lib/event-solutions'
import { createPageMetadata, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
const hub = '/event-solutions'
export const dynamicParams = false

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findSolution((await params).slug)
  if (!page) notFound()
  return createPageMetadata({
    title: page.seoTitle ?? page.title,
    description: page.intro,
    image: page.image,
    imageSize: page.imageSize,
    imageAlt: page.imageAlt,
    path: `${hub}/${page.slug}`,
  })
}

export default async function EventSolution({ params }: Props) {
  const page = findSolution((await params).slug)
  if (!page) notFound()
  const related = findSolution(page.related)
  const links = [page.resource]
  if (related) links.push({ label: related.title, href: `${hub}/${related.slug}` })

  for (const item of solutions) {
    if (item.options && item.related === page.slug && !links.some(link => link.href === hub + '/' + item.slug)) {
      links.push({label:item.title, href:hub + '/' + item.slug})
    }
  }

  return (
    <PageShell>
      <JsonLd data={[
        getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Event solutions', path: hub },
          { name: page.title, path: `${hub}/${page.slug}` },
        ]),
        getFaqSchema([{ question: page.question, answer: page.answer }]),
        ...(['Event services', 'Interactive technology'].includes(page.group) ? [
          getServiceSchema({ name: page.title, description: page.intro, path: hub + '/' + page.slug, image: page.image, areaServed: ['India'] }),
        ] : []),
      ]} />
      <article className="content-grid px-6 pb-28 pt-4 sm:px-24">
        <Link href={hub} className="inline-block py-3 text-sm hover:underline">← All event solutions</Link>
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d4af37] [html.day-theme_&]:text-[#795a08]">{page.group}</p>
            <h1 className="mt-5 text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[1.06] tracking-tight [overflow-wrap:anywhere]">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">{page.intro}</p>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#d4af37] px-6 py-4 font-semibold text-black hover:underline">
              Discuss your event <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image priority src={page.image} alt={page.imageAlt ?? ''} fill className="object-cover" sizes="(min-width: 1024px) 46vw, 90vw" />
          </div>
        </div>
        {page.slug === 'in-game-promotions' && <SponsorshipCalculator />}
        <div className="mt-14 grid gap-10 border-t border-white/20 pt-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{page.heading}</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{page.example}</p>
            {page.options && <section className="mt-10">
              <h2 className="text-2xl font-semibold tracking-tight">{page.comparison}</h2>
              <dl className="mt-5 divide-y divide-current/20 border-y border-current/20">
                {page.options.map(option => <div key={option.name} className="grid gap-2 py-5 md:grid-cols-[1fr_2fr] md:gap-5">
                  <dt className="font-semibold">{option.name}</dt>
                  <dd className="leading-relaxed">{option.body}</dd>
                </div>)}
              </dl>
            </section>}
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
            <Link className="inline-block py-2 font-semibold underline underline-offset-4" href="/contact">Send your brief</Link>
          </aside>
        </div>
        <PavilionExample slug={page.slug} />
        <h2 className="mb-4 mt-16 text-2xl font-semibold">Related work and ideas</h2>
        {links.map(({ label, href }) => (
          <Link key={href} href={href} className="flex items-center justify-between gap-4 border-t border-white/15 py-5 hover:underline">
            {label}<ArrowUpRight aria-hidden className="shrink-0" size={20} />
          </Link>
        ))}
      </article>
    </PageShell>
  )
}
