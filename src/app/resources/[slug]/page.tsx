import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/site/page-shell'
import { JsonLd } from '@/components/site/json-ld'
import { resources } from '@/lib/event-resources'
import { planners } from '@/lib/event-planners'
import { portraitCapacity } from '@/lib/portrait-capacity'
import { absoluteUrl, createPageMetadata, getBreadcrumbSchema } from '@/lib/seo'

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
  const renderStudy = r.slug === 'ai-photo-booth-render-capacity'
  return <PageShell>
    <JsonLd data={[
      getBreadcrumbSchema([{name:'Home',path:'/'},{name:'Resources',path:'/resources'},{name:r.title,path:'/resources/'+r.slug}]),
      ...(renderStudy ? [{
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        name: r.title,
        description: r.description + ' These are modelled planning scenarios, not measured event performance.',
        url: absoluteUrl('/resources/' + r.slug),
        creator: { '@id': absoluteUrl('/#organization') },
        distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: absoluteUrl('/downloads/' + r.file) },
      }] : []),
    ]}/>
    <article className="mx-auto max-w-3xl px-5 pb-28 pt-8">
      <Link href="/resources" className="underline underline-offset-4">All event resources</Link>
      <h1 className="mt-8 text-4xl font-bold tracking-tight md:text-6xl">{r.title}</h1>
      <p className="my-6 text-xl leading-relaxed">{r.description}</p>
      <a className="inline-block rounded-full bg-[#f3ce67] px-6 py-4 font-semibold text-black" href={'/downloads/'+r.file} download={r.file}>Download {r.file.split('.')[1].toUpperCase()} ↓</a>
      {[[r.limit?'Findings':'Getting started',r.first],[r.limit?'Method':'In practice',r.second],['Limitations',r.limit]].map(([name,body])=>body&&<section key={name}>
        <h2 className="mb-3 mt-10 text-2xl font-semibold">{name}</h2>
        <p className="text-lg leading-relaxed">{body}</p>
      </section>)}
      {renderStudy && <section className="mt-10" aria-labelledby="render-study-table">
        <h2 id="render-study-table" className="text-2xl font-semibold">Scenario results at 80% utilisation</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums sm:text-base">
            <caption className="sr-only">Peak demand, seconds per render, required slots and modelled hourly capacity</caption>
            <thead><tr className="border-b border-current/30"><th scope="col" className="p-2">Portraits/hour</th><th scope="col" className="p-2">Seconds/render</th><th scope="col" className="p-2">Slots needed</th><th scope="col" className="p-2">Capacity/hour</th></tr></thead>
            <tbody>{[60,120,240].flatMap(demand => [15,30,60,90].map(seconds => {
              const slots = portraitCapacity(demand,60,seconds,1,80).requiredSlots
              const capacity = portraitCapacity(demand,60,seconds,slots,80).capacity
              return <tr key={demand+'-'+seconds} className="border-b border-current/15"><td className="p-2">{demand}</td><td className="p-2">{seconds}</td><td className="p-2">{slots}</td><td className="p-2">{capacity}</td></tr>
            }))}</tbody>
          </table>
        </div>
        <p className="mt-4 text-sm">Prepared by Nebuloid Tech Studio, 26 December 2026. The same 12 rows are available in the CSV above.</p>
      </section>}
      <Link className="mt-10 block border-t border-current/25 pt-6 underline underline-offset-4" href={'/tools/'+tool.slug}>{tool.title} →</Link>
    </article>
  </PageShell>
}
