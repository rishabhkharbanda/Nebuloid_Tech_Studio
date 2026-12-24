import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/site/page-shell'
import { EventPlanner } from '@/components/site/event-planner'
import { JsonLd } from '@/components/site/json-ld'
import { planners } from '@/lib/event-planners'
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

type Props = {params: Promise<{slug:string}>}
export const dynamicParams = false
export function generateStaticParams() {
  return planners.map(({slug})=>({slug}))
}
function findTool(slug:string) {
  return planners.find(tool=>tool.slug===slug) ?? notFound()
}
export async function generateMetadata({params}:Props) {
  const tool = findTool((await params).slug)
  return createPageMetadata({title:tool.title, description:tool.intro, path:'/tools/'+tool.slug})
}

export default async function ToolPage({params}:Props) {
  const tool = findTool((await params).slug)
  return (
    <PageShell>
      <JsonLd data={getBreadcrumbSchema([{name:'Home',path:'/'},{name:'Event planning tools',path:'/tools'},{name:tool.title,path:'/tools/'+tool.slug}])}/>
      <article className="mx-auto max-w-6xl px-5 pb-28 pt-6 sm:px-10">
        <Link className="inline-block py-2 text-sm underline underline-offset-4" href="/tools">← All planning tools</Link>
        <h1 className="mt-4 max-w-4xl text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight [overflow-wrap:anywhere]">{tool.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">{tool.intro}</p>
        <section aria-label={tool.short} className="my-9 rounded-3xl border border-current/20 p-4 shadow-sm sm:p-8">
          <EventPlanner key={tool.slug} slug={tool.slug}/>
        </section>
        <div className="grid gap-8 md:grid-cols-2">
          <div><h2 className="text-2xl font-semibold">How it works</h2><p className="mt-3 leading-relaxed">{tool.method}</p></div>
          <div><h2 className="text-2xl font-semibold">Example</h2><p className="mt-3 leading-relaxed">{tool.example}</p></div>
        </div>
        <Link className="mt-6 inline-block py-3 font-medium underline underline-offset-4" href={tool.article}>{tool.link} ↗</Link>
        <div className="mt-10 border-t border-current/20 pt-8">
          <h2 className="text-2xl font-semibold">Planning a live event?</h2>
          <p className="my-4">Share the venue, dates and expected attendance with our team.</p>
          <Link className="inline-block rounded-full bg-[#d4af37] px-6 py-3 font-semibold text-black" href="/contact">Discuss your event ↗</Link>
        </div>
      </article>
    </PageShell>
  )
}
