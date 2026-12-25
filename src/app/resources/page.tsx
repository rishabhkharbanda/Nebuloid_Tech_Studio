import Link from 'next/link'
import { PageShell } from '@/components/site/page-shell'
import { JsonLd } from '@/components/site/json-ld'
import { resources } from '@/lib/event-resources'
import { createPageMetadata, getItemListSchema } from '@/lib/seo'

const title = 'Free event planning templates and research'
const description = 'Download editable budgets, a proposal deck and printable exhibition guides. Explore staffing and photo booth capacity models with the underlying data.'
const path = '/resources'
export const metadata = createPageMetadata({title, description, path})

export default function ResourcesPage() {
  return <PageShell>
    <JsonLd data={getItemListSchema({name:title,description,path,items:resources.map(r=>({
      name:r.title,description:r.description,path:path+'/'+r.slug,
    }))})}/>
    <div className="mx-auto max-w-7xl px-5 pb-28 pt-8 md:px-10">
      <Link href="/tools" className="underline underline-offset-4">Event planning tools</Link>
      <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed">{description}</p>
      {['Templates and guides','Capacity studies'].map((label,i)=><section key={label}>
        <h2 className="mb-5 mt-12 text-3xl font-semibold">{label}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resources.filter(r=>Boolean(r.limit)===Boolean(i)).map(r=>
            <Link key={r.slug} className="rounded-3xl border border-current/25 p-6 hover:border-[#d4af37]" href={path+'/'+r.slug}>
              <span className="font-mono text-sm uppercase">{r.file.split('.')[1]} ↗</span>
              <h3 className="mb-3 mt-5 text-2xl font-semibold">{r.title}</h3>
              <p className="leading-relaxed opacity-80">{r.description}</p>
            </Link>)}
        </div>
      </section>)}
    </div>
  </PageShell>
}
