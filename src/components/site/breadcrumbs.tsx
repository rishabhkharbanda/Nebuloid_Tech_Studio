'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { JsonLd } from '@/components/site/json-ld'
import { getBreadcrumbSchema } from '@/lib/seo'

// These standalone pages don't emit their own BreadcrumbList.
const standalone = new Map(Object.entries({
  about: 'About', capabilities: 'Capabilities', industries: 'Industries',
  'digital-experiences': 'Digital Experiences', technology: 'Technology',
  process: 'Process', faq: 'FAQ', privacy: 'Privacy Policy', terms: 'Terms',
  'event-solutions': 'Event Solutions', resources: 'Resources', tools: 'Event Planning Tools',
}))

const labels = new Map<string, string>([
  ...standalone,
  ['insights', 'Blogs'], ['experiences', 'Experiences'],
  ['bharattex', 'Bharat Tex'], ['national-book-trust-filbo', 'National Book Trust at FILBo'],
])
const markets = new Map([['usa', 'USA'], ['india', 'India'], ['dubai', 'Dubai']])
const acronyms = new Set(['ai', 'ar', 'vr', 'qr', 'led', 'roi', 'nfc', 'av', 'rfid', 'gitex'])

function label(slug: string) {
  return labels.get(slug) ?? slug.split('-').map(word =>
    acronyms.has(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')
}

export function Breadcrumbs({ title }: { title?: string }) {
  const pathname = usePathname() || '/'
  const parts = pathname.split('/').filter(Boolean)
  if (!parts.length) return null

  const [section] = parts
  const market = markets.get(section)
  const current = title || label(parts[parts.length - 1])
  const trail = [{ name: 'Home', path: '/' }]
  if (parts.length > 1) {
    // Regional pages live under sections of the solutions hub, not index routes.
    trail.push(market
      ? { name: 'Event Solutions', path: '/event-solutions' }
      : { name: label(section), path: '/' + section })
  }
  trail.push({ name: market ? market + ' · ' + current : current, path: pathname })

  return (
    <nav aria-label="Breadcrumb" className="px-6 md:px-10 lg:px-16">
      {parts.length === 1 && standalone.has(section) && (
        <JsonLd data={getBreadcrumbSchema(trail)} />
      )}
      <ol className="content-grid flex flex-wrap items-center gap-x-2 border-b border-current/15 pb-3 text-sm leading-5">
        {trail.map(({ name, path }, index) => (
          <li key={path} className="flex min-w-0 items-center gap-2">
            {index > 0 && <ChevronRight size={14} aria-hidden="true" className="shrink-0 opacity-60" />}
            {index === trail.length - 1 ? (
              <span aria-current="page" className="py-2 font-medium [overflow-wrap:anywhere]">{name}</span>
            ) : (
              <Link href={path} className="rounded-sm py-2 underline decoration-current/40 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2">
                {name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
