import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/site/page-shell'
import { JsonLd } from '@/components/site/json-ld'
import { resources } from '@/lib/event-resources'
import { planners } from '@/lib/event-planners'
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

type Props = {params: Promise<{slug:string}>}
export const dynamicParams = false
export function generateStaticParams() {
  return resources.map(({slug})=>({slug}))
}
function resource(slug:string) {
  return resources.find(r=>r.slug===slug) ?? notFound()
}
export async function generateMetadata({params}:Props) {
  const r = resource((await params).slug)
  return createPageMetadata({title:r.title, description:r.description, path:'/resources/'+r.slug})
}

export default async function ResourcePage({params}:Props) {
  const r = resource((await params).slug)
  const tool = planners[r.tool]
  return <PageShell>
    <JsonLd data={getBreadcrumbSchema([{name:'Home',path:'/'},{name:'Resources',path:'/resources'},{name:r.title,path:'/resources/'+r.slug}])}/>
    <article className="mx-auto max-w-3xl px-5 pb-28 pt-8">
      <Link href="/resources" className="underline underline-offset-4">All event resources</Link>
      <h1 className="mt-8 text-4xl font-bold tracking-tight md:text-6xl">{r.title}</h1>
      <p className="my-6 text-xl leading-relaxed">{r.description}</p>
      <a className="inline-block rounded-full bg-[#f3ce67] px-6 py-4 font-semibold text-black" href={'/downloads/'+r.file} download={r.file}>Download {r.file.split('.')[1].toUpperCase()} ↓</a>
      {[[r.limit?'Findings':'Getting started',r.first],[r.limit?'Method':'In practice',r.second],['Limitations',r.limit]].map(([name,body])=>body&&<section key={name}>
        <h2 className="mb-3 mt-10 text-2xl font-semibold">{name}</h2>
        <p className="text-lg leading-relaxed">{body}</p>
      </section>)}
      <Link className="mt-10 block border-t border-current/25 pt-6 underline underline-offset-4" href={'/tools/'+tool.slug}>{tool.title} →</Link>
    </article>
  </PageShell>
}
