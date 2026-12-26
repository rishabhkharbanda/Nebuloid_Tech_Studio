import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { JsonLd } from '@/components/site/json-ld'
import { PageShell } from '@/components/site/page-shell'
import { faqs } from '@/lib/site-data'
import { createPageMetadata, getFaqSchema } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about Nebuloid Tech Studio event experience services, creative technology, timelines, and multi-city event support.',
  path: '/faq',
  keywords: [
    'event agency FAQ',
    'creative technology event questions',
    'corporate event planning help',
  ],
})

const deliveryFaqs = [
  { question: 'Do you support exhibitions in Dubai and the United States?', answer: 'Nebuloid can develop software and creative technology from India for international projects. Confirm local hardware, installation, logistics and show-day staffing with the delivery partner before booking.' },
  { question: 'How can I estimate an event technology budget?', answer: 'Share venue, show days, equipment, staffing, visitor volume and creative requirements. Our free event planning calculators can help you compare cost assumptions before requesting a project-specific quote.' },
  { question: 'How can I evaluate your exhibition work?', answer: 'Browse the digital experience case studies, including BharatTex and the National Book Trust FILBo pavilion, to see examples of our interactive installations and project photographs.' },
]

const allFaqs = [...faqs, ...deliveryFaqs]

export default function FaqPage() {
  return (
    <PageShell>
      <JsonLd data={getFaqSchema(allFaqs)} />
      <div className="section-padding pb-32">
        <div className="content-grid">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d4af37]">
            FAQs
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            Questions worth asking before your next event.
          </h1>

          <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
            {allFaqs.map((faq) => (
              <div key={faq.question} className="py-10 md:py-12">
                <h2 className="text-xl font-semibold leading-snug tracking-[-0.02em] md:text-2xl">
                  {faq.question}
                </h2>
                <p className="mt-4 max-w-3xl leading-relaxed text-[#F1E9DB]/65 md:text-lg">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="underline" href="/tools">Event planning calculators</Link>
            <Link className="underline" href="/digital-experiences">Project case studies</Link>
            <Link className="underline" href="/event-solutions">Explore event solutions</Link>
          </div>

          <Link
            href="/contact"
            className="group mt-16 inline-flex items-center gap-3 rounded-full border border-[#F1E9DB]/25 px-6 py-4 text-base font-medium transition-all hover:border-[#d4af37]/50 hover:bg-[#F1E9DB]/5"
          >
            Still have questions? Get in touch
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
