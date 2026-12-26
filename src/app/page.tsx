import { CompanyFacts } from '@/components/site/company-facts'
import { EventPlanningLinks } from '@/components/site/event-planning-links'
import type { Metadata } from 'next'
import { Footer } from '@/components/site/footer'
import { HeroSection } from '@/components/site/hero-section'
import { HomeBelowFold } from '@/components/site/home-below-fold'
import { HomeScrollExplore } from '@/components/site/home-scroll-explore'
import { JsonLd } from '@/components/site/json-ld'
import { Navbar } from '@/components/site/navbar'
import { SiteFloatingActions } from '@/components/site/site-floating-actions'
import { getHeroSlides } from '@/lib/content'
import { createPageMetadata, getFaqSchema } from '@/lib/seo'
import { faqs } from '@/lib/site-data'

export const metadata: Metadata = createPageMetadata({
  title: 'Event Technology Company in India',
  description:
    'Plan a corporate event or exhibition in India with Nebuloid Tech Studio. Explore AI photo booths, interactive games, touchscreen kiosks and QR check-in.',
  path: '/',
  keywords: [
    'digital experience studio India',
    'event technology company Gurugram',
    'interactive visitor experience',
    'AI selfie booth development',
    'government digital platform',
    'touchscreen kiosk software',
  ],
})

/** Refresh homepage blog/digital CMS sections periodically. */
export const revalidate = 86400

export default async function Home() {
  const heroSlides = await getHeroSlides()

  return (
    <div className="relative overflow-clip bg-[#090909] text-[#F1E9DB]">
      <JsonLd data={getFaqSchema([...faqs])} />
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <HeroSection slides={heroSlides} />
        <HomeScrollExplore />
        <EventPlanningLinks />
        <CompanyFacts />
        <HomeBelowFold />
      </main>
      <Footer />
      <SiteFloatingActions />
    </div>
  )
}
