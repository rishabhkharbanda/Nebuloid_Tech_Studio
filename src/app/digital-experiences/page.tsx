import type { Metadata } from 'next'
import { ListingPage } from '@/components/site/listing-page'
import { PageShell } from '@/components/site/page-shell'
import { getDigitalExperienceCards } from '@/lib/content'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Our Work — Digital & Event Portfolio',
  description:
    'Explore Nebuloid portfolio work — BharatTex, FILBo, and Paras Dham — interactive platforms, AI activations, and immersive visitor experiences.',
  path: '/digital-experiences',
  keywords: [
    'digital experience studio India',
    'BharatTex digital experience',
    'FILBo AI experience',
    'interactive visitor experience',
    'touchscreen kiosk development',
  ],
})

export default async function DigitalExperiencesIndexPage() {
  const cards = await getDigitalExperienceCards()
  const items = cards.map((card) => ({
    href: card.ctaHref || `/digital-experiences/${card.slug}`,
    title: card.title,
    category: card.category,
    description: card.overview,
    image: card.image,
    meta: card.client,
  })).filter(item => item.href !== '/digital-experiences/interactive-pavilion-exhibits')
  items.push({
    href: '/digital-experiences/interactive-pavilion-exhibits',
    title: 'Interactive pavilion exhibits',
    category: 'Exhibit design',
    description: 'Photographs and silent films of Digital Kathputli, a wind turbine model and a push-to-learn screen, with practical design notes.',
    image: '/assets/pavilion/detail.webp',
    meta: 'Illustrated project showcase',
  })

  return (
    <PageShell>
      <ListingPage
        label="Our Work"
        title="Portfolio projects we've designed, built, and delivered."
        description="BharatTex, FILBo, and Paras Dham — real deployments where Nebuloid technology shaped visitor journeys on the ground."
        items={items}
      />
    </PageShell>
  )
}
