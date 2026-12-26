import Link from 'next/link'
import { siteConfig } from '@/lib/seo'

export function CompanyFacts() {
  return (
    <section aria-labelledby="company-facts" className="content-grid px-6 py-12 md:px-10 lg:px-16">
      <h2 id="company-facts" className="max-w-3xl text-2xl font-semibold tracking-tight md:text-3xl">What does Nebuloid Tech Studio do?</h2>
      <p className="mt-4 max-w-3xl leading-relaxed md:text-lg">
        Nebuloid Tech Studio LLP is a creative and event technology studio based in Gurugram, Haryana, India. We design interactive visitor experiences for exhibitions, corporate events and brand activations, combining digital content with software and on-site technology planning.
      </p>
      <dl className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-current/20 p-5">
          <dt className="font-semibold">Services</dt>
          <dd className="mt-2 leading-relaxed"><Link href="/technology/ai-photo-booths" className="underline">AI photo booths</Link>, <Link href="/technology/interactive-games" className="underline">interactive games</Link>, <Link href="/technology/touchscreen-kiosks" className="underline">touchscreen kiosks</Link>, QR check-in and event analytics.</dd>
        </div>
        <div className="rounded-xl border border-current/20 p-5">
          <dt className="font-semibold">Markets and delivery</dt>
          <dd className="mt-2 leading-relaxed">India, with software and creative technology support for <Link href="/dubai/event-technology-company" className="underline">Dubai</Link> and <Link href="/usa/trade-show-technology" className="underline">US trade shows</Link>. For international projects, agree hardware, installation and on-site operations with the local delivery partner.</dd>
        </div>
        <div className="rounded-xl border border-current/20 p-5">
          <dt className="font-semibold">Project examples</dt>
          <dd className="mt-2 leading-relaxed">See the installations at <Link href="/digital-experiences/bharattex" className="underline">BharatTex</Link> and the <Link href="/digital-experiences/national-book-trust-filbo" className="underline">National Book Trust FILBo pavilion</Link>, the <Link href="/digital-experiences/interactive-pavilion-exhibits" className="underline">interactive pavilion exhibit showcase</Link>, plus <Link href="/tools" className="underline">free event planning tools</Link>.</dd>
        </div>
        <div className="rounded-xl border border-current/20 p-5 min-w-0">
          <dt className="font-semibold">Contact the studio</dt>
          <dd className="mt-2 leading-relaxed [overflow-wrap:anywhere]"><a href={'mailto:' + siteConfig.email} className="underline">{siteConfig.email}</a><br/><a href={'tel:' + siteConfig.phone} className="underline">{siteConfig.phone}</a><br/><Link href="/contact" className="underline">Discuss your event</Link> · <Link href="/faq" className="underline">Common questions</Link></dd>
        </div>
      </dl>
    </section>
  )
}
