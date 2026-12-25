import { solutions } from './event-solutions'

export type SearchResult = {
  title: string
  href: string
  category: string
  excerpt?: string
}

/** Static pages always available for search (dynamic CMS items added via API). */
export const staticSearchIndex: SearchResult[] = [
  { title: 'Home', href: '/', category: 'Page' },
  { title: 'Experiences We Offer', href: '/experiences', category: 'Page' },
  { title: 'Our Work', href: '/digital-experiences', category: 'Page' },
  { title: 'Blogs', href: '/insights', category: 'Page' },
  { title: 'About', href: '/about', category: 'Page' },
  { title: 'Contact', href: '/contact', category: 'Page' },
  { title: 'Capabilities', href: '/capabilities', category: 'Page' },
  { title: 'Technology', href: '/technology', category: 'Page' },
  { title: 'Industries', href: '/industries', category: 'Page' },
  { title: 'Process', href: '/process', category: 'Page' },
  { title: 'FAQ', href: '/faq', category: 'Page' },
  { title: 'Event solutions', href: '/event-solutions', category: 'Page' },
  ...solutions.map(page => ({
    title: page.title,
    href: '/event-solutions/' + page.slug,
    category: 'Event solution',
    excerpt: page.intro,
  })),
]

function normalise(text: string) {
  return text.toLowerCase().replace(/[\s\u2010-\u2015-]+/g, ' ').trim()
}

export function filterSearchResults(items: SearchResult[], query: string, limit = 8) {
  const needle = normalise(query)
  if (!needle) return []
  const exact: SearchResult[] = []
  const titles: SearchResult[] = []
  const descriptions: SearchResult[] = []
  for (const item of items) {
    const title = normalise(item.title)
    if (title === needle) exact.push(item)
    else if (title.includes(needle)) titles.push(item)
    else if (normalise(item.category).includes(needle) || normalise(item.excerpt ?? '').includes(needle)) {
      descriptions.push(item)
    }
  }
  return [...exact, ...titles, ...descriptions].slice(0, limit)
}

export function mergeSearchResults(...groups: SearchResult[][]) {
  const seen = new Set<string>()
  const merged: SearchResult[] = []
  for (const group of groups) {
    for (const item of group) {
      if (seen.has(item.href)) continue
      seen.add(item.href)
      merged.push(item)
    }
  }
  return merged
}
