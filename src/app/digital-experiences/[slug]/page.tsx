import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectEvidence, hasProjectEvidence } from '@/components/site/authority-evidence'
import { DetailLayout } from '@/components/site/detail-layout'
import { JsonLd } from '@/components/site/json-ld'
import { PageShell } from '@/components/site/page-shell'
import type { PublicDigitalProject } from '@/lib/cms/types'
import { getAllDigitalProjectSlugs, getDigitalProjectBySlug } from '@/lib/content'
import { createPageMetadata, getBreadcrumbSchema, getServiceSchema } from '@/lib/seo'

type PageProps = {
  params: Promise<{ slug: string }>
}

function buildSections(project: PublicDigitalProject) {
  const sections: { title: string; items: string[] }[] = []
  const interactive = project.interactiveExperiences
  const hasGallery = project.gallery.length > 0

  if (interactive) {
    if (interactive.aiBooth?.length) {
      sections.push({
        title: 'AI Selfie Booth',
        items: [...interactive.aiBooth],
      })
    }
    if (interactive.games?.length) {
      sections.push({
        title: 'Interactive Games',
        items: [...interactive.games],
      })
    }
    if (interactive.technologies?.length && !hasGallery) {
      sections.push({
        title: 'Interactive Technologies',
        items: [...interactive.technologies],
      })
    }
  }

  if (project.impact.length) {
    sections.push({
      title: hasProjectEvidence(project.slug) ? 'Intended project outcomes' : 'Business Impact',
      items: [...project.impact],
    })
  }

  return sections
}

function buildHighlights(project: PublicDigitalProject) {
  const hasGallery = project.gallery.length > 0
  if (!hasGallery) return [...project.contribution]

  const skip = new Set([
    'interactive gaming experiences',
    'gamification',
    'touchscreen experience design',
  ])
  return project.contribution.filter((item) => !skip.has(item.toLowerCase()))
}

export async function generateStaticParams() {
  const slugs = await getAllDigitalProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getDigitalProjectBySlug(slug)
  if (!project) return { title: 'Digital Experience Not Found' }

  return createPageMetadata({
    title: project.metaTitle || project.title,
    description: project.metaDescription || project.overview,
    path: `/digital-experiences/${slug}`,
    canonicalPath: project.canonicalPath || `/digital-experiences/${slug}`,
    image: project.ogImageUrl || project.image,
    noIndex: project.robotsIndex === false,
    keywords: [
      project.focusKeyword,
      project.client.toLowerCase(),
      ...project.category.split(' · ').map((item) => item.toLowerCase()),
      'digital experience case study',
      'experiential marketing',
    ].filter((value): value is string => Boolean(value)),
  })
}

export default async function DigitalExperiencePage({ params }: PageProps) {
  const { slug } = await params
  const project = await getDigitalProjectBySlug(slug)
  if (!project) notFound()

  return (
    <PageShell>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Our Work', path: '/digital-experiences' },
            { name: project.title, path: `/digital-experiences/${slug}` },
          ]),
          getServiceSchema({
            name: project.title,
            description: project.metaDescription || project.overview,
            path: project.canonicalPath || `/digital-experiences/${slug}`,
            image: project.ogImageUrl || project.image,
          }),
        ]}
      />
      <DetailLayout
        backHref="/digital-experiences"
        backLabel="All Our Work"
        category={project.category}
        title={project.title}
        image={project.image}
        imageAlt={project.title}
        intro={project.overview}
        sections={buildSections(project)}
        highlights={buildHighlights(project)}
        meta={[...project.techStack]}
        gallery={project.gallery.length ? [...project.gallery] : undefined}
        galleryTitle={project.galleryTitle}
        galleryHeading={project.galleryHeading}
        galleryAspect={project.galleryAspect}
        supportingContent={<ProjectEvidence slug={slug} />}
      />
    </PageShell>
  )
}
