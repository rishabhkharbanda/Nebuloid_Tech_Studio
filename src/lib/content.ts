import {
  getPublishedBlogBySlug,
  getPublishedBlogPostsCms,
  getPublishedDigitalBySlug,
  getPublishedExperienceBySlug,
  listDigitalCardsCms,
  listExperienceServicesCms,
  listHeroSlidesCms,
  mapCmsBlogToPublic,
  mapCmsDigitalToPublic,
  mapCmsExperienceToPublic,
  mapCmsHeroSlideToPublic,
  cmsEnabled,
} from '@/lib/cms/queries'
import type { PublicDigitalProject, PublicExperienceService, PublicHeroSlide } from '@/lib/cms/types'
import { digitalProjects } from '@/lib/digital-data'
import { delhiExpoBlogs2026 } from '@/lib/delhi-expo-blogs-2026'
import {
  blogPosts,
  defaultHeroDescription,
  heroStates,
  industries,
  projects,
  services,
  technologies,
} from '@/lib/site-data'
import {
  blogDetails,
  industryDetails,
  projectDetails,
  serviceDetails,
  technologyDetails,
} from '@/lib/detail-content'
import { parseBlogDate } from '@/lib/seo'

export function getProjectBySlug(slug: string) {
  const project = projects.find((item) => item.slug === slug)
  if (!project) return null
  const details = projectDetails[slug]
  if (!details) return null
  return { ...project, ...details }
}

export function getStaticServiceBySlug(slug: string) {
  const service = services.find((item) => item.slug === slug)
  if (!service) return null
  const details = serviceDetails[slug]
  if (!details) return null
  return { ...service, ...details }
}

/** @deprecated Use getServiceBySlug — sync fallback only. */
export function getServiceBySlug(slug: string) {
  return getStaticServiceBySlug(slug)
}

export async function getExperienceServiceBySlug(
  slug: string,
): Promise<PublicExperienceService | null> {
  if (cmsEnabled()) {
    try {
      const cms = await getPublishedExperienceBySlug(slug)
      if (cms) {
        const all = await listExperienceServicesCms(false)
        const index = all.findIndex((row) => row.slug === slug)
        return mapCmsExperienceToPublic(cms, index >= 0 ? index : 0)
      }
    } catch {
      // Fall through.
    }
  }
  const staticService = getStaticServiceBySlug(slug)
  if (!staticService) return null
  const index = services.findIndex((item) => item.slug === slug)
  return {
    id: staticService.id,
    slug: staticService.slug,
    title: staticService.title,
    description: staticService.description,
    detail: staticService.detail,
    tags: [...staticService.tags],
    image: staticService.image,
    imageAlt: `${staticService.title} — event experience by Nebuloid Tech Studio`,
    intro: staticService.intro,
    sections: staticService.sections.map((section) => ({ ...section })),
    highlights: [...staticService.highlights],
  }
}

export async function getExperienceServices(): Promise<PublicExperienceService[]> {
  if (cmsEnabled()) {
    try {
      const rows = await listExperienceServicesCms(false)
      if (rows.length > 0) {
        return rows.map((row, index) => mapCmsExperienceToPublic(row, index))
      }
    } catch {
      // Fall through.
    }
  }

  return services.map((service, index) => {
    const details = serviceDetails[service.slug]
    return {
      id: service.id,
      slug: service.slug,
      title: service.title,
      description: service.description,
      detail: service.detail,
      tags: [...service.tags],
      image: service.image,
      imageAlt: `${service.title} — event experience by Nebuloid Tech Studio`,
      intro: details?.intro ?? service.description,
      sections: details?.sections.map((section) => ({ ...section })) ?? [],
      highlights: details?.highlights ? [...details.highlights] : [],
    }
  })
}

export async function getHeroSlides(): Promise<PublicHeroSlide[]> {
  if (cmsEnabled()) {
    try {
      const rows = await listHeroSlidesCms(false)
      if (rows.length > 0) {
        return rows.map((row) => {
          const mapped = mapCmsHeroSlideToPublic(row)
          return {
            ...mapped,
            description: mapped.description || defaultHeroDescription,
          }
        })
      }
    } catch {
      // Fall through.
    }
  }

  return heroStates.map((slide, index) => ({
    id: `static-hero-${index}`,
    title: slide.title,
    description: defaultHeroDescription,
    image: slide.image,
    imageAlt: `${slide.title.replace(/\.$/, '')} — event experience by Nebuloid Tech Studio`,
    classes: slide.classes,
  }))
}

function getStaticBlogPostBySlug(slug: string) {
  const post = blogPosts.find((item) => item.slug === slug)
  if (!post) return null
  const details = blogDetails[slug]
  if (!details) return null
  const datePublished = parseBlogDate(post.date)
  return {
    ...post,
    ...details,
    imageAlt: '',
    metaTitle: 'metaTitle' in post && post.metaTitle ? post.metaTitle : post.title,
    metaDescription:
      'metaDescription' in post && post.metaDescription ? post.metaDescription : post.excerpt,
    bodyHtml: '',
    datePublished,
    dateModified: datePublished,
    tags: [] as string[],
    focusKeyword: '',
    canonicalPath: `/insights/${post.slug}`,
    ogImageUrl: details.image ?? '',
    twitterImageUrl: details.image ?? '',
    robotsIndex: true,
    authorName: 'Nebuloid Tech Studio',
    schemaType: 'BlogPosting',
  }
}

const delhiExpoSeoBySlug = new Map(delhiExpoBlogs2026.map((post) => [post.slug, post]))

/** Prefer authored static SEO/images when CMS still has long titles or remote Unsplash URLs. */
function withDelhiExpoStaticSeo<T extends {
  slug: string
  metaTitle: string
  metaDescription: string
  image: string
  imageAlt: string
  ogImageUrl: string
  twitterImageUrl: string
  focusKeyword: string
}>(post: T): T {
  const seo = delhiExpoSeoBySlug.get(post.slug)
  if (!seo) return post
  return {
    ...post,
    metaTitle: seo.metaTitle,
    metaDescription: seo.metaDescription,
    image: seo.featuredImageUrl,
    imageAlt: seo.featuredImageAlt || post.imageAlt,
    ogImageUrl: seo.featuredImageUrl,
    twitterImageUrl: seo.featuredImageUrl,
    focusKeyword: seo.focusKeyword || post.focusKeyword,
  }
}

const mergedBoothArticles = new Set([
  'what-is-an-ai-photo-booth',
  'what-is-an-ai-photo-booth-and-how-does-it-work',
])

function editorialBlogPost(row: ReturnType<typeof mapCmsBlogToPublic>) {
  const post = withDelhiExpoStaticSeo(row)
  const original = post.bodyHtml || post.body.join(' ')
  if (post.slug === 'ai-photo-booth-case-study' && original.includes('Replace the illustrative details')) {
    const title = 'AI Photo Booth Case Study: India’s Pavilion at FILBo'
    const excerpt = 'How Nebuloid and the National Book Trust brought themed portraits, a touchscreen quiz and an interactive map to the Bogotá International Book Fair.'
    const image = '/assets/digital-experiences/filbo/filbo-hero.jpg'
    return {
      ...post, title, excerpt, metaTitle: title, metaDescription: excerpt, image,
      imageAlt: 'India’s pavilion at the Bogotá International Book Fair',
      ogImageUrl: image, twitterImageUrl: image, readTime: '2 min read',
      dateModified: '2026-12-25T00:00:00.000Z',
      bodyHtml: `
        <h2>The brief</h2>
        <p>At the Bogotá International Book Fair, the National Book Trust wanted visitors to explore Indian culture inside India’s pavilion. Nebuloid built two ways to participate. Guests could step into a themed portrait or explore the country through a game.</p>
        <h2>From camera to keepsake</h2>
        <p>The selfie booth used a visitor’s photograph to create a portrait in a scene inspired by India. The themes included traditional wedding attire and wildlife settings with an elephant or a lioness. Each visitor could download the branded image by scanning a QR code.</p>
        <p>The choice of scene was part of the experience. Someone interested in wildlife could take away a different image from a guest curious about wedding traditions, even though both used the same camera station.</p>
        <h2>A second route through the pavilion</h2>
        <p>Visitors who preferred a game could try the India Quiz or use the Interactive Map Explorer on a touchscreen. The map invited exploration without a score, while the quiz gave groups a challenge to share.</p>
        <h2>What another exhibitor can use</h2>
        <p>Give guests a choice that makes sense for the subject. For a travel stand, that could mean choosing a landscape for a portrait or building a route on a map. To evaluate a similar installation, track completed portraits, successful downloads and game completions separately. A single guest can take part in all three.</p>
        <p><a href="/digital-experiences/national-book-trust-filbo">See the FILBo project gallery and example portraits</a> or <a href="/insights/how-does-an-ai-photo-booth-work">follow the camera and delivery workflow</a>.</p>
      `,
    }
  }
  if (post.slug === 'how-does-an-ai-photo-booth-work' && post.bodyHtml.includes('The End-to-End Process')) {
    const title = 'What Is an AI Photo Booth and How Does It Work?'
    const excerpt = 'Follow a guest from camera capture to QR download. Compare AI and traditional booths and see a real example from India’s pavilion at FILBo.'
    return {
      ...post, title, excerpt, metaTitle: title, metaDescription: excerpt,
      dateModified: post.dateModified > '2026-12-25T00:00:00.000Z' ? post.dateModified : '2026-12-25T00:00:00.000Z',
      bodyHtml: post.bodyHtml + `
        <h2>When is an AI booth a better fit than a traditional photo booth?</h2>
        <p>A traditional booth is a good choice when guests want an accurate group photo with a branded frame. An AI booth can place guests in a new setting or illustrate them in a chosen style. That extra processing step means you should test the wait for the finished image as well as the speed of the camera.</p>
        <p>For a busy stand, let the next visitor take a picture while the previous guest collects theirs. Rehearse a failed download and offer a standard photo if the rendering queue stalls.</p>
        <h2>What does that look like at a live event?</h2>
        <p>At the Bogotá International Book Fair, visitors to India’s pavilion could take home a themed portrait or play a touchscreen game. <a href="/insights/ai-photo-booth-case-study">Read the FILBo case study</a> and <a href="/insights/best-ai-photo-booth-software">compare software before booking</a>.</p>
      `,
    }
  }
  return post
}

export async function getBlogPostBySlug(slug: string) {
  if (cmsEnabled()) {
    try {
      const cmsPost = await getPublishedBlogBySlug(slug)
      if (cmsPost) return editorialBlogPost(mapCmsBlogToPublic(cmsPost))
    } catch (error) {
      // A database outage must not turn a published CMS article into a cached 404.
      const fallback = getStaticBlogPostBySlug(slug)
      if (fallback) return fallback
      throw error
    }
  }
  return getStaticBlogPostBySlug(slug)
}

/** Sync helper for generateStaticParams fallback paths. */
export function getBlogPostBySlugSync(slug: string) {
  return getStaticBlogPostBySlug(slug)
}

export function getIndustryBySlug(slug: string) {
  const industry = industries.find((item) => item.slug === slug)
  if (!industry) return null
  const details = industryDetails[slug]
  if (!details) return null
  return { ...industry, ...details }
}

export function getTechnologyBySlug(slug: string) {
  const technology = technologies.find((item) => item.slug === slug)
  if (!technology) return null
  const details = technologyDetails[slug]
  if (!details) return null
  return { ...technology, ...details }
}

export function getAllProjectSlugs() {
  return projects.map((project) => project.slug)
}

export async function getAllServiceSlugs() {
  const staticSlugs = services.map((service) => service.slug)
  if (!cmsEnabled()) return staticSlugs
  try {
    const rows = await listExperienceServicesCms(false)
    return Array.from(new Set([...rows.map((row) => row.slug), ...staticSlugs]))
  } catch {
    return staticSlugs
  }
}

export function getAllServiceSlugsSync() {
  return services.map((service) => service.slug)
}

export async function getAllBlogSlugs() {
  const staticSlugs = blogPosts.map((post) => post.slug).filter(slug => !mergedBoothArticles.has(slug))
  if (!cmsEnabled()) return staticSlugs
  try {
    const cmsPosts = await getPublishedBlogPostsCms()
    return Array.from(new Set([...cmsPosts.map((post) => post.slug).filter(slug => !mergedBoothArticles.has(slug)), ...staticSlugs]))
  } catch {
    return staticSlugs
  }
}

export function getAllBlogSlugsSync() {
  return blogPosts.map((post) => post.slug)
}

export async function getBlogPostsForListing() {
  const staticList = blogPosts.filter(post => !mergedBoothArticles.has(post.slug)).map((post) => {
    const details = blogDetails[post.slug]
    const datePublished = parseBlogDate(post.date)
    return {
      ...post,
      image: details?.image ?? '',
      imageAlt: '',
      metaTitle: 'metaTitle' in post && post.metaTitle ? post.metaTitle : post.title,
      metaDescription:
        'metaDescription' in post && post.metaDescription ? post.metaDescription : post.excerpt,
      body: details?.body ?? [],
      bodyHtml: '',
      datePublished,
      dateModified: datePublished,
      tags: [] as string[],
      focusKeyword: '',
      canonicalPath: `/insights/${post.slug}`,
      ogImageUrl: details?.image ?? '',
      twitterImageUrl: details?.image ?? '',
      robotsIndex: true,
      authorName: 'Nebuloid Tech Studio',
      schemaType: 'BlogPosting',
    }
  })

  if (cmsEnabled()) {
    try {
      const cmsPosts = await getPublishedBlogPostsCms()
      if (cmsPosts.length > 0) {
        const cmsMapped = cmsPosts
          .filter(post => !mergedBoothArticles.has(post.slug))
          .map(post => editorialBlogPost(mapCmsBlogToPublic(post)))
        const cmsSlugs = new Set(cmsMapped.map((post) => post.slug))
        return [...cmsMapped, ...staticList.filter((post) => !cmsSlugs.has(post.slug))]
      }
    } catch {
      // Fall through.
    }
  }

  return staticList
}

export async function getRelatedBlogPosts(slug: string, limit = 3) {
  const posts = await getBlogPostsForListing()
  const current = posts.find((post) => post.slug === slug)
  if (!current) return posts.filter((post) => post.slug !== slug).slice(0, limit)
  const sameCategory = posts.filter(
    (post) => post.slug !== slug && post.category === current.category,
  )
  const rest = posts.filter(
    (post) => post.slug !== slug && post.category !== current.category,
  )
  return [...sameCategory, ...rest].slice(0, limit)
}

export function getAllIndustrySlugs() {
  return industries.map((industry) => industry.slug)
}

export function getAllTechnologySlugs() {
  return technologies.map((technology) => technology.slug)
}

function mapStaticDigitalProject(slug: string): PublicDigitalProject | null {
  const project = digitalProjects.find((item) => item.slug === slug)
  if (!project) return null
  const interactive =
    'interactiveExperiences' in project
      ? {
          aiBooth:
            'aiBooth' in project.interactiveExperiences
              ? [...project.interactiveExperiences.aiBooth]
              : undefined,
          games:
            'games' in project.interactiveExperiences
              ? [...project.interactiveExperiences.games]
              : undefined,
          technologies:
            'technologies' in project.interactiveExperiences
              ? [...project.interactiveExperiences.technologies]
              : undefined,
        }
      : undefined
  return {
    slug: project.slug,
    client: project.client,
    subtitle: 'subtitle' in project ? project.subtitle : undefined,
    category: project.category,
    title: project.title,
    overview: project.overview,
    image: project.image,
    galleryTitle: 'galleryTitle' in project ? project.galleryTitle : undefined,
    galleryHeading: 'galleryHeading' in project ? project.galleryHeading : undefined,
    galleryAspect: 'galleryAspect' in project ? project.galleryAspect : undefined,
    gallery: 'gallery' in project ? project.gallery.map((item) => ({ ...item })) : [],
    contribution: [...project.contribution],
    interactiveExperiences: interactive,
    techStack: [...project.techStack],
    impact: [...project.impact],
  }
}

export async function getDigitalProjectBySlug(slug: string): Promise<PublicDigitalProject | null> {
  if (cmsEnabled()) {
    try {
      const cms = await getPublishedDigitalBySlug(slug)
      const hasCaseStudy =
        Boolean(cms) &&
        (((cms!.gallery?.length ?? 0) > 0) ||
          ((cms!.contribution?.length ?? 0) > 0) ||
          ((cms!.impact?.length ?? 0) > 0) ||
          ((cms!.techStack?.length ?? 0) > 0))
      if (cms && hasCaseStudy) {
        return mapCmsDigitalToPublic(cms)
      }
    } catch {
      // Fall through.
    }
  }
  return mapStaticDigitalProject(slug)
}

export function getDigitalProjectBySlugSync(slug: string) {
  return mapStaticDigitalProject(slug)
}

export async function getAllDigitalProjectSlugs() {
  const staticSlugs = digitalProjects.map((project) => project.slug)
  if (!cmsEnabled()) return staticSlugs
  try {
    const cards = await listDigitalCardsCms(false)
    return Array.from(new Set([...cards.map((card) => card.slug), ...staticSlugs]))
  } catch {
    return staticSlugs
  }
}

export function getAllDigitalProjectSlugsSync() {
  return digitalProjects.map((project) => project.slug)
}

export type PublicDigitalCard = {
  slug: string
  title: string
  overview: string
  image: string
  imageAlt: string
  category: string
  client: string
  ctaText: string
  ctaHref: string
}

export async function getDigitalExperienceCards(): Promise<PublicDigitalCard[]> {
  if (cmsEnabled()) {
    try {
      const cards = await listDigitalCardsCms(false)
      if (cards.length > 0) {
        return cards.map((card) => ({
          slug: card.slug,
          title: card.title,
          overview: card.shortDescription,
          image: card.imageUrl,
          imageAlt: card.imageAlt || card.title,
          category: card.category,
          client: card.clientLabel || card.category,
          ctaText: card.ctaText,
          ctaHref: card.ctaHref || `/digital-experiences/${card.slug}`,
        }))
      }
    } catch {
      // Fall through.
    }
  }

  return digitalProjects.map((project) => ({
    slug: project.slug,
    title: project.title,
    overview: project.overview,
    image: project.image,
    imageAlt: project.client,
    category: project.category,
    client: project.client,
    ctaText: 'View Case Study',
    ctaHref: `/digital-experiences/${project.slug}`,
  }))
}
