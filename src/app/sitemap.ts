import type { MetadataRoute } from 'next'
import {
  getAllDigitalProjectSlugs,
  getAllIndustrySlugs,
  getAllProjectSlugs,
  getAllServiceSlugs,
  getAllTechnologySlugs,
  getBlogPostsForListing,
} from '@/lib/content'
import { resolveAllLocationLandingSlugs } from '@/lib/location-landings'
import { absoluteUrl } from '@/lib/seo'

const staticRoutes: MetadataRoute.Sitemap = [
  { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
  { url: absoluteUrl('/about'), changeFrequency: 'monthly', priority: 0.9 },
  // /solutions permanently redirects to /experiences — do not list redirect sources.
  { url: absoluteUrl('/experiences'), changeFrequency: 'weekly', priority: 0.9 },
  { url: absoluteUrl('/digital-experiences'), changeFrequency: 'weekly', priority: 0.9 },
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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [digitalSlugs, blogPosts, locationSlugs, serviceSlugs] = await Promise.all([
    getAllDigitalProjectSlugs(),
    getBlogPostsForListing(),
    resolveAllLocationLandingSlugs(),
    getAllServiceSlugs(),
  ])
  const dynamicRoutes: MetadataRoute.Sitemap = [
    ...getAllProjectSlugs().map((slug) => ({
      url: absoluteUrl(`/experiences/${slug}`),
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
      if (post.robotsIndex === false || (post.canonicalPath && post.canonicalPath !== path)) {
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
