import Link from 'next/link'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/site/json-ld'
import { InsightsListing } from '@/components/site/insights-listing'
import { PageShell } from '@/components/site/page-shell'
import { getBlogPostsForListingCached } from '@/lib/cms/cached-content'
import { blogCover } from '@/lib/blog-cover'
import { getDefaultBlogImageUrl } from '@/lib/blog-image'
import { createPageMetadata, getBreadcrumbSchema, getItemListSchema } from '@/lib/seo'

/** Keep CMS publishes visible without a full redeploy. */
export const revalidate = 86400

export const metadata: Metadata = createPageMetadata({
  title: 'Event Industry Insights',
  description:
    'Expert insights on event branding, corporate events, experiential marketing, AI for events, and creative technology from Nebuloid Tech Studio.',
  path: '/insights',
  keywords: [
    'event branding insights',
    'corporate event trends',
    'experiential marketing blog',
    'AI for events articles',
    'AI photo booth insights',
  ],
})

type PageProps = {
  searchParams: Promise<{ category?: string; q?: string }>
}

export default async function InsightsIndexPage({ searchParams }: PageProps) {
  const posts = await getBlogPostsForListingCached()
  const topics = new Map<string, typeof posts>()
  for (const post of posts) {
    const topic = post.category.trim() || 'General'
    const group = topics.get(topic) ?? []
    topics.set(topic, [...group, post])
  }
  const params = await searchParams
  const initialCategory = params.category?.trim() || 'All'
  const defaultImage = await getDefaultBlogImageUrl()

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blogs', path: '/insights' },
          ]),
          getItemListSchema({
            name: 'Nebuloid Blog Insights',
            description: 'Articles on event technology, AI experiences, and digital activations.',
            path: '/insights',
            items: posts.map((post) => ({
              name: post.title,
              path: `/insights/${post.slug}`,
              description: post.excerpt,
            })),
          }),
        ]}
      />
      <InsightsListing
        initialCategory={initialCategory}
        posts={posts.map((post) => {
          const { image, imageAlt } = blogCover(post, defaultImage)
          return {
            slug: post.slug,
            title: post.title,
            excerpt: post.excerpt,
            date: post.date,
            category: post.category,
            readTime: post.readTime,
            image,
            imageAlt,
          }
        })}
      />
      <div className="content-grid px-6 pb-10 lg:px-16">
        <Link href="/tools" className="inline-block py-3 text-lg font-semibold underline underline-offset-4">Free event calculators and planning worksheets ↗</Link>
      </div>
      <nav aria-label="Blog archive" className="content-grid px-6 pb-24 lg:px-16">
        <h2 className="mb-6 text-3xl font-semibold">Browse all articles by topic</h2>
        <div className="grid items-start gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from(topics).sort(([a], [b]) => a.localeCompare(b)).map(([topic, group]) => (
            <details key={topic} className="border-t border-current/15">
              <summary className="cursor-pointer py-4 font-medium">{topic} ({group.length})</summary>
              <ul className="mb-6 space-y-3">
                {group.map(post => (
                  <li key={post.slug}>
                    <Link prefetch={false} className="block py-1 underline underline-offset-4" href={`/insights/${post.slug}`}>
                      {post.title.replace(/\s*\| Nebuloid Tech Studio$/i, '')}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </nav>
    </PageShell>
  )
}
