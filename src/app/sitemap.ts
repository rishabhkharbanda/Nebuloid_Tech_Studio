import { resources } from '@/lib/event-resources'
import { planners } from '@/lib/event-planners'
import { canonicalArticlePath } from '@/lib/blog-search'
import { marketPages } from '@/lib/market-pages'
import { solutions } from '@/lib/event-solutions'
import type { MetadataRoute } from 'next'
import {
  getAllDigitalProjectSlugsSync,
  getAllIndustrySlugs,
  getAllProjectSlugs,
  getAllServiceSlugsSync,
  getAllTechnologySlugs,
  getBlogPostsForListing,
} from '@/lib/content'
import { listDigitalCardsCms, listExperienceServicesCms, listLocationLandingsCms } from '@/lib/cms/queries'
import { getAllLocationLandingSlugs } from '@/lib/location-landings'
import { absoluteUrl } from '@/lib/seo'

const staticRoutes: MetadataRoute.Sitemap = [
  { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
  { url: absoluteUrl('/about'), changeFrequency: 'monthly', priority: 0.9 },
  // /solutions permanently redirects to /experiences — do not list redirect sources.
  { url: absoluteUrl('/experiences'), changeFrequency: 'weekly', priority: 0.9 },
  { url: absoluteUrl('/digital-experiences'), changeFrequency: 'weekly', priority: 0.9 },
  { url: absoluteUrl('/digital-experiences/interactive-pavilion-exhibits'), changeFrequency: 'monthly', priority: 0.85 },
  { url: absoluteUrl('/capabilities'), changeFrequency: 'weekly', priority: 0.9 },
  { url: absoluteUrl('/insights'), changeFrequency: 'weekly', priority: 0.85 },
  { url: absoluteUrl('/industries'), changeFrequency: 'monthly', priority: 0.85 },
  { url: absoluteUrl('/technology'), changeFrequency: 'monthly', priority: 0.85 },
  { url: absoluteUrl('/process'), changeFrequency: 'monthly', priority: 0.75 },
  { url: absoluteUrl('/faq'), changeFrequency: 'monthly', priority: 0.75 },
  { url: absoluteUrl('/contact'), changeFrequency: 'monthly', priority: 0.9 },
  { url: absoluteUrl('/arcade'), changeFrequency: 'monthly', priority: 0.85 },
  { url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.3 },
  { url: absoluteUrl('/terms'), changeFrequency: 'yearly', priority: 0.3 },
]

type SitemapRecord = {
  slug: string
  robotsIndex?: boolean | null
  canonicalPath?: string | null
}

function isIndexable(path: string, record: SitemapRecord) {
  return record.robotsIndex !== false && (!record.canonicalPath || record.canonicalPath === path)
}

// A published CMS override can also remove a static URL from the sitemap.
function indexableSlugs(prefix: string, defaults: string[], records: SitemapRecord[]) {
  const slugs = new Set(defaults)
  for (const record of records) {
    if (isIndexable(prefix + record.slug, record)) slugs.add(record.slug)
    else slugs.delete(record.slug)
  }
  return Array.from(slugs)
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [digital, blogPosts, locations, services] = await Promise.all([
    listDigitalCardsCms(false),
    getBlogPostsForListing(),
    listLocationLandingsCms(),
    listExperienceServicesCms(false),
  ])
  const digitalSlugs = indexableSlugs('/digital-experiences/', getAllDigitalProjectSlugsSync(), digital)
  const locationSlugs = indexableSlugs(
    '/',
    getAllLocationLandingSlugs(),
    locations.filter((row) => row.status === 'published'),
  )
  const serviceSlugs = indexableSlugs(
    '/experiences/',
    [...getAllServiceSlugsSync(), ...getAllProjectSlugs()],
    services,
  )
  const dynamicRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/event-solutions'), changeFrequency: 'monthly', priority: 0.85 },
    { url: absoluteUrl('/resources'), changeFrequency: 'monthly', priority: 0.8 },
    ...resources.map(r => ({ url: absoluteUrl('/resources/' + r.slug), changeFrequency: 'monthly' as const, priority: 0.75 })),
    { url: absoluteUrl('/tools'), changeFrequency: 'monthly', priority: 0.85 },
    ...planners.map(tool => ({ url: absoluteUrl('/tools/' + tool.slug), changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...marketPages.map(({ market, slug }) => ({
      url: absoluteUrl('/' + market + '/' + slug),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...solutions.map(({ slug }) => ({
      url: absoluteUrl(`/event-solutions/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...digitalSlugs.map((slug) => ({
      url: absoluteUrl(`/digital-experiences/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...serviceSlugs.map((slug) => ({
      url: absoluteUrl(`/experiences/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...blogPosts.flatMap((post) => {
      const path = `/insights/${post.slug}`
      if (!isIndexable(path, { ...post, canonicalPath: canonicalArticlePath(post.slug, post.canonicalPath) })) {
        return []
      }
      const date = post.dateModified || post.datePublished
      return [{
        url: absoluteUrl(path),
        ...(date && Number.isFinite(Date.parse(date)) ? { lastModified: new Date(date) } : {}),
        changeFrequency: 'weekly' as const,
        priority: 0.75,
      }]
    }),
    ...getAllIndustrySlugs().map((slug) => ({
      url: absoluteUrl(`/industries/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    ...getAllTechnologySlugs().map((slug) => ({
      url: absoluteUrl(`/technology/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    ...locationSlugs.map((slug) => ({
      url: absoluteUrl(`/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ]

  const seen = new Set<string>()
  return [...staticRoutes, ...dynamicRoutes].filter((entry) => {
    if (seen.has(entry.url)) return false
    seen.add(entry.url)
    return true
  })
}
