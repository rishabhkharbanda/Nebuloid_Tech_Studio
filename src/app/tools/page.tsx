import Link from 'next/link'
import { ArrowUpRight, Calculator, Camera, Users, Ticket, ClipboardCheck, Timer, Store, Wallet, Monitor, Ruler, Leaf, CalendarCheck, Target, Settings } from 'lucide-react'
import { PageShell } from '@/components/site/page-shell'
import { JsonLd } from '@/components/site/json-ld'
import { planners } from '@/lib/event-planners'
import { createPageMetadata, getItemListSchema } from '@/lib/seo'

const title = 'Free Event Planning Tools and Calculators'
const description = 'Estimate attendance, budgets, LED wall size, lead value and more. Download results as a CSV or use the planning checklist. No sign-up required.'
const path = '/tools'
const icons = [Calculator, Camera, Users, Ticket, ClipboardCheck, Timer, Store, Wallet, Monitor, Ruler, Leaf, CalendarCheck, Target, Settings]
export const metadata = createPageMetadata({title, description, path})

export default function ToolsPage() {
  return (
    <PageShell>
      <JsonLd data={getItemListSchema({name:title,description,path,items:planners.map(tool=>({
        name:tool.title,description:tool.intro,path:path+'/'+tool.slug,
      }))})}/>
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-8 md:px-10">
        <p className="font-mono text-xs uppercase tracking-widest">For exhibitors and event teams</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-none tracking-tight">Free event planning tools<span className="text-[#d4af37]">.</span></h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-80">{description}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {planners.map((tool,i)=>{
            const Icon = icons[i] ?? Calculator
            return <Link key={tool.slug} href={path+'/'+tool.slug} className="group flex flex-col rounded-3xl border border-current/20 p-6 transition hover:border-[#d4af37] hover:shadow-lg">
              <div className="flex items-center justify-between"><Icon className="rounded-2xl bg-[#d4af37] p-3 text-black" size={52} aria-hidden/><ArrowUpRight aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:rotate-45"/></div>
              <h2 className="mt-7 text-2xl font-semibold tracking-tight">{tool.short}</h2>
              <p className="mt-3 leading-relaxed opacity-80">{tool.intro}</p>
            </Link>
          })}
        </div>
        <Link className="mt-12 block rounded-3xl border border-current/25 p-6 text-xl font-semibold hover:underline" href="/resources">Download free event templates, guides and capacity studies →</Link>
        <Link href="/event-solutions/in-game-promotions#calculator" className="mt-5 block underline underline-offset-4">Estimate sponsorship value for an in-game promotion →</Link>
        <h2 className="mt-16 text-3xl font-semibold">From the show floor</h2>
        <p className="my-4 max-w-2xl">See how the visitor journey changes across a book fair, a textile pavilion and an interactive gallery.</p>
        {[
          ['India at FILBo · AI portraits and a touchscreen quiz','/insights/ai-photo-booth-case-study'],
          ['BharatTex · A shared display and a personal kiosk','/digital-experiences/bharattex'],
          ['Paras Dham Girnar · Interactive visitor galleries','/digital-experiences/paras-dham-girnar'],
        ].map(([label,href])=><Link key={href} className="flex items-center justify-between gap-4 border-t border-current/20 py-5 hover:underline" href={href}>{label}<ArrowUpRight size={20} className="shrink-0" aria-hidden/></Link>)}
      </div>
    </PageShell>
  )
}
