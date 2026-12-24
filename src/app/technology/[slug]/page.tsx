import { findSolution } from '@/lib/event-solutions'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DetailLayout } from '@/components/site/detail-layout'
import { GeoDetailExtras } from '@/components/site/geo-detail-extras'
import { JsonLd } from '@/components/site/json-ld'
import { PageShell } from '@/components/site/page-shell'
import { getAllTechnologySlugs, getTechnologyBySlug } from '@/lib/content'
import { getTechnologyGeoOrFallback } from '@/lib/geo-enrichment'
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
} from '@/lib/seo'

const searchTitles: Record<string, string> = {
  'ai-photo-booths': 'AI Photo Booths for Corporate Events in India',
  'interactive-games': 'Interactive Games for Exhibition Stalls',
  'touchscreen-kiosks': 'Touchscreen Kiosks for Exhibitions and Events',
  'qr-check-in-systems': 'QR Code Check-in for Events and Conferences',
}

const planningPages: Record<string, string> = {
  'interactive-games': 'interactive-games-for-exhibitions',
  'touchscreen-kiosks': 'touch-screen-kiosk-rental-delhi',
  'qr-check-in-systems': 'event-registration-india',
  'ai-photo-booths': 'ai-photo-booth-vs-360',
  'led-wall-content': 'interactive-led-wall',
  'venue-navigation': 'trade-shows',
  'live-dashboards': 'event-gamification',
  'lead-capture': 'exhibition-stall-engagement',
}

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllTechnologySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const technology = getTechnologyBySlug(slug)
  if (!technology) return { title: 'Technology Not Found' }

  return createPageMetadata({
    title: searchTitles[slug] ?? technology.title,
    description: technology.intro,
    path: `/technology/${slug}`,
    image: technology.image,
    keywords: [
      technology.title.toLowerCase(),
      'event technology',
      'corporate event systems',
    ],
  })
}

export default async function TechnologyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const technology = getTechnologyBySlug(slug)
  if (!technology) notFound()
  const guide = findSolution(planningPages[slug])
  const geo = getTechnologyGeoOrFallback(
    slug,
    technology.title,
    technology.intro,
    technology.highlights,
  )

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Technology', path: '/technology' },
            { name: technology.title, path: `/technology/${slug}` },
          ]),
          getServiceSchema({
            name: technology.title,
            description: technology.intro,
            path: `/technology/${slug}`,
            image: technology.image,
          }),
          ...(geo ? [getFaqSchema(geo.faqs)] : []),
        ]}
      />
      <DetailLayout
        backHref="/technology"
        backLabel="All Technology"
        category="Technology"
        title={technology.title}
        image={technology.image}
        imageAlt={`${technology.title} — Nebuloid event technology`}
        intro={technology.intro}
        sections={technology.sections}
        highlights={technology.highlights}
      />
      <GeoDetailExtras serviceName={technology.title} geo={guide ? {
        ...geo,
        relatedLinks: [
          { label: guide.title, href: `/event-solutions/${guide.slug}` },
          ...geo.relatedLinks,
        ],
      } : geo} />
    </PageShell>
  )
}
