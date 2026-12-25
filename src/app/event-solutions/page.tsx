import { markets, marketPages } from '@/lib/market-pages'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { JsonLd } from '@/components/site/json-ld'
import { PageShell } from '@/components/site/page-shell'
import { solutionGroups, solutions } from '@/lib/event-solutions'
import { createPageMetadata, getItemListSchema } from '@/lib/seo'

const groups = [...solutionGroups, ...Object.values(markets)]
const entries = [
  ...solutions.map(item => ({ ...item, href: '/event-solutions/' + item.slug })),
  ...marketPages.map(item => ({ ...item, group: markets[item.market], href: '/' + item.market + '/' + item.slug })),
]

function anchor(group: string) {
  return group === markets.usa ? 'usa' : group.toLowerCase().replaceAll(' ', '-')
}

const title = 'Event Technology Solutions and Planning Guides'
const description = 'Explore exhibition technology, pop-up activations, product launches and check-in. Compare options and prepare a brief for your event team.'
const path = '/event-solutions'

export const metadata = createPageMetadata({ title, description, path })

export default function EventSolutions() {
  return (
    <PageShell>
      <JsonLd data={getItemListSchema({
        name: title, description, path,
        items: entries.map((item) => ({
          name: item.title, description: item.intro, path: item.href,
        })),
      })} />
      <div className="content-grid px-6 pb-28 pt-10 sm:px-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4af37] [html.day-theme_&]:text-[#795a08]">Project planning</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-[1.02] tracking-tight">
          Event technology solutions
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{description}</p>
        <Link href="/tools" className="mt-5 inline-block rounded-full bg-[#d4af37] px-5 py-3 font-semibold text-black">Free calculators and planning checklist ↗</Link>
        <nav aria-label="Jump to a category" className="mt-8 flex flex-wrap gap-3">
          {groups.map((group) => (
            <a key={group} href={`#${anchor(group)}`}
              className="rounded-full border border-white/30 px-4 py-3 text-sm hover:underline">
              {group}
            </a>
          ))}
        </nav>
        {groups.map((group) => {
          const pages = entries.filter((item) => item.group === group)
          return (
            <section key={group} id={anchor(group)}
              className="mt-16 grid scroll-mt-28 gap-6 border-t border-white/20 pt-7 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">{group}</h2>
                <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl">
                  <Image src={pages[0].image} alt="" fill sizes="(min-width: 1024px) 36vw, 90vw" className="object-cover" />
                </div>
              </div>
              <ul>
                {pages.map((item) => (
                  <li key={item.slug} className="border-b border-white/15">
                    <Link href={item.href} prefetch={false}
                      className="group flex items-center justify-between gap-4 py-5 text-lg font-medium">
                      <span className="group-hover:underline">{item.title}</span>
                      <ArrowUpRight aria-hidden size={20} className="shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </PageShell>
  )
}
