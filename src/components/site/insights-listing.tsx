'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const PAGE_SIZE = 12

export type InsightsListItem = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
  image?: string
  imageAlt?: string
}

function Cover({ post, eager }: { post: InsightsListItem; eager: boolean }) {
  const [failed, setFailed] = useState(false)
  const src = !failed && post.image ? post.image : '/assets/site-content/blog-default.jpg'
  return (
    <Image
      src={src}
      alt={failed ? '' : post.imageAlt ?? ''}
      fill
      unoptimized={!src.startsWith('/')}
      loading={eager ? 'eager' : 'lazy'}
      sizes="(min-width: 1568px) 464px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  )
}

export function InsightsListing({
  posts,
  initialCategory = 'All',
}: {
  posts: InsightsListItem[]
  initialCategory?: string
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(initialCategory || 'All')
  const [page, setPage] = useState(1)
  const deferredQuery = useDeferredValue(query)

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((post) => post.category).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b))
    return ['All', ...unique]
  }, [posts])

  // Keep deep-linked category valid once posts load.
  const safeCategory = categories.includes(category) ? category : 'All'

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesCategory = safeCategory === 'All' || post.category === safeCategory
      if (!matchesCategory) return false
      if (!needle) return true
      return [post.title, post.excerpt, post.category].some((value) =>
        value.toLowerCase().includes(needle),
      )
    })
  }, [posts, safeCategory, deferredQuery])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)

  const pagePosts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, currentPage])

  const rangeStart = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, filtered.length)

  function goToPage(nextPage: number) {
    setPage(Math.min(Math.max(1, nextPage), totalPages))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="px-5 pb-28 pt-6 md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-[clamp(2.5rem,5vw,4.75rem)] font-bold leading-none tracking-[-0.055em]">
              Studio blog<span className="text-[#d4af37]">.</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed opacity-75">
              Ideas and practical guides for event teams, brands and agencies.
            </p>
          </div>
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">Search blogs</span>
            <Search
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 opacity-60"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search titles, topics, or keywords"
              className="w-full rounded-full border border-white/12 bg-white/[0.03] py-3.5 pl-11 pr-11 text-base outline-none transition placeholder:text-current/60 focus:border-[#d4af37]/45 focus:bg-white/[0.05]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => { setQuery(''); setPage(1) }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#F1E9DB]/45 transition hover:text-[#d4af37]"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            ) : null}
          </label>

        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-y border-current/15 py-4">
          <label className="min-w-0">
            <span className="sr-only">Filter by category</span>
            <select
              className="max-w-full truncate rounded-full border border-current/25 bg-transparent px-4 py-2.5 text-sm font-medium focus-visible:outline-[#d4af37]"
              value={safeCategory}
              onChange={(event) => {
                setCategory(event.target.value)
                setPage(1)
              }}
            >
              {categories.map((item) => (
                <option key={item} value={item} className="bg-[#090909] text-[#F1E9DB]">
                  {item === 'All' ? 'All topics' : item}
                </option>
              ))}
            </select>
          </label>
          <p aria-live="polite" className="text-sm tabular-nums opacity-75">
            {filtered.length > 0 ? `${rangeStart}–${rangeEnd} of ` : ''}
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        {pagePosts.length > 0 ? (
          <>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pagePosts.map((post, index) => (
                <article key={post.slug} className="min-w-0">
                  <Link
                    href={`/insights/${post.slug}`}
                    aria-label={post.title}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-current/15 bg-white/[0.035] shadow-sm transition duration-300 hover:border-[#d4af37] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37] motion-safe:hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-black/10">
                      <Cover post={post} eager={index < 3} />
                      {post.category && (
                        <span className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-xl bg-black/80 px-3 py-1.5 text-xs font-medium text-white [overflow-wrap:anywhere]">
                          {post.category}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5 xl:p-6">
                      <p className="text-xs font-medium opacity-70">
                        {[post.date, post.readTime].filter(Boolean).join(' · ')}
                      </p>
                      <h2 className="mt-3 text-xl font-semibold leading-tight tracking-[-0.025em] [overflow-wrap:anywhere] xl:text-2xl">
                        {post.title}
                      </h2>
                      <p className="mb-6 mt-3 line-clamp-3 text-sm leading-relaxed opacity-75 [overflow-wrap:anywhere]">
                        {post.excerpt}
                      </p>
                      <span className="mt-auto flex items-center justify-between border-t border-current/15 pt-4 text-sm font-semibold">
                        Read article
                        <span className="rounded-full bg-[#d4af37] p-2 text-black motion-safe:transition-transform motion-safe:group-hover:rotate-45">
                          <ArrowUpRight size={18} aria-hidden />
                        </span>
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {totalPages > 1 ? (
              <nav
                className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
                aria-label="Blog pagination"
              >
                <button
                  type="button"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F1E9DB]/70 transition enabled:hover:border-[#d4af37]/45 enabled:hover:text-[#d4af37] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft size={14} aria-hidden />
                  Previous
                </button>

                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F1E9DB]/45">
                  Page {currentPage} of {totalPages}
                </p>

                <button
                  type="button"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F1E9DB]/70 transition enabled:hover:border-[#d4af37]/45 enabled:hover:text-[#d4af37] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Next
                  <ChevronRight size={14} aria-hidden />
                </button>
              </nav>
            ) : null}
          </>
        ) : (
          <div className="mt-16 border border-dashed border-white/15 px-6 py-16 text-center">
            <p className="text-lg text-[#F1E9DB]/70">No articles match that search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('All')
                setPage(1)
              }}
              className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#d4af37] transition hover:text-[#F1E9DB]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
