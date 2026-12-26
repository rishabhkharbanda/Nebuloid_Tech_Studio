import Link from 'next/link'

type Reference = { label: string; href: string }

const projectNotes: Record<string, { objective: string; evidence: string; measure: string; links: Reference[] }> = {
  bharattex: {
    objective: 'Make the farm-to-market textile story easy to explore at both group and individual viewing distances.',
    evidence: 'The existing gallery shows the 5F Vision media wall, the Famous Textiles of Punjab touchscreen, the Colours of Punjab mural display and the blended yarn exhibit. The wall communicates the overall story; the kiosk provides a separate, more focused point of exploration.',
    measure: 'On a future pavilion, count completed kiosk journeys separately from general footfall, test whether visitors can identify the five stages without staff assistance, and compare interruptions at each station before moving displays or changing the route.',
    links: [
      { label: 'Digital pavilion planning for Dubai', href: '/dubai/digital-pavilion-solutions' },
      { label: 'Trade show technology for US exhibitors', href: '/usa/trade-show-technology' },
      { label: 'Exhibition engagement calculator', href: '/tools/exhibition-booth-engagement-calculator' },
    ],
  },
  'national-book-trust-filbo': {
    objective: 'Bring Indian culture to life through a combination of themed AI portraits and educational touchscreen experiences.',
    evidence: 'The published gallery contains themed AI portrait outputs, including cultural and wildlife styles. The project description also documents an India quiz and interactive map explorer. These are distinct visitor activities rather than a single photo-printing service.',
    measure: 'For a future activation, record completed portraits, failed deliveries and median processing time in a rehearsal. For the quiz, separate attempts from completions. Keep image delivery separate from any marketing opt-in.',
    links: [
      { label: 'AI photo booth software for US events', href: '/usa/ai-photo-booth-software' },
      { label: 'AI photo booth for Dubai events', href: '/dubai/ai-photo-booth' },
      { label: 'Model portrait processing capacity', href: '/tools/ai-photo-booth-processing-capacity-calculator' },
    ],
  },
  'paras-dham-girnar': {
    objective: 'Create ways for visitors to explore educational and spiritual themes through a mix of interactive galleries.',
    evidence: 'The gallery shows an AI touchscreen pillar, the Inside Out emotion exhibit, a motion-sensor corridor, a multimedia emotion exhibit and soundscape displays. Physical surroundings and digital content serve different parts of the journey.',
    measure: 'For a similar installation, test each activity with a first-time visitor, then record instruction requests, completions, resets and any accessibility barriers. A station that looks impressive but needs repeated explanations may need clearer cues.',
    links: [
      { label: 'Interactive kiosk software for Dubai', href: '/dubai/interactive-kiosks' },
      { label: 'Interactive trade show games for US booths', href: '/usa/interactive-trade-show-games' },
      { label: 'Interactive pavilion exhibits', href: '/digital-experiences/interactive-pavilion-exhibits' },
    ],
  },
}

const marketNotes: Record<string, { text: string; links: Reference[] }> = {
  'usa/ai-photo-booth-software': {
    text: 'Ask a software supplier to demonstrate capture, rendering and delivery as separate steps. Our FILBo portfolio includes themed AI portrait outputs; use the independent capacity model below to size processing for your own US event. It is not a benchmark from FILBo.',
    links: [{ label: 'See FILBo AI portrait examples', href: '/digital-experiences/national-book-trust-filbo' }, { label: 'Calculate render capacity for your guest volume', href: '/tools/ai-photo-booth-processing-capacity-calculator' }, { label: 'Download the modelled capacity scenarios', href: '/resources/ai-photo-booth-render-capacity' }],
  },
  'dubai/ai-photo-booth': {
    text: 'Run a photo-booth pilot with the intended camera, lighting and approved visual styles. Agree with the local supplier who will test internet availability, portrait retrieval, retries and show-day technical support.',
    links: [{ label: 'View the themed portraits in the FILBo portfolio', href: '/digital-experiences/national-book-trust-filbo' }, { label: 'Size parallel portrait processing', href: '/tools/ai-photo-booth-processing-capacity-calculator' }],
  },
  'dubai/exhibition-visitor-tracking': {
    text: 'The BharatTex gallery shows a media wall and a separate touchscreen. At a stand with a similar layout, assign each station a consistent event name and measure unique visits, completed interactions and opt-in enquiries separately. Do not infer footfall or sales from photographs.',
    links: [{ label: 'See the BharatTex display and kiosk', href: '/digital-experiences/bharattex' }, { label: 'Calculate engagement and follow-up rates', href: '/tools/exhibition-booth-engagement-calculator' }],
  },
  'usa/trade-show-technology': {
    text: 'The BharatTex portfolio illustrates how an overview display and an individual kiosk can serve different visitor needs. For a US trade show, brief the local exhibit builder on sightlines, device specifications and the aisle-to-demo handoff before software production.',
    links: [{ label: 'Explore the BharatTex pavilion', href: '/digital-experiences/bharattex' }, { label: 'Download the stall design brief', href: '/resources/stall-design-brief' }],
  },
  'usa/interactive-trade-show-games': {
    text: 'The Paras Dham Girnar gallery documents a motion-sensor game area. For a US booth, test tracking range and reset time on the actual equipment before the event, and design a spectator route that does not enter the sensor zone.',
    links: [{ label: 'See interactive galleries at Paras Dham Girnar', href: '/digital-experiences/paras-dham-girnar' }, { label: 'Plan exhibition space', href: '/tools/exhibition-space-calculator' }],
  },
  'usa/event-technology-for-agencies': {
    text: 'A cultural pavilion can combine shared story displays with individual interactions, as illustrated in our BharatTex portfolio. Ask for a versioned software handoff, an integration rehearsal with the local AV crew and a clear escalation owner.',
    links: [{ label: 'View a documented pavilion', href: '/digital-experiences/bharattex' }, { label: 'Review the exhibition checklist', href: '/resources/exhibition-checklist' }],
  },
  'dubai/event-technology-company': {
    text: 'Browse examples of themed portraits, kiosks and physical-digital exhibits before deciding which format accommodates your venue. The projects below demonstrate the approach; hardware and on-site support for a Dubai event are agreed separately.',
    links: [{ label: 'Interactive pavilion photos and films', href: '/digital-experiences/interactive-pavilion-exhibits' }, { label: 'FILBo AI experience', href: '/digital-experiences/national-book-trust-filbo' }],
  },
  'dubai/interactive-kiosks': {
    text: 'The BharatTex touchscreen illustrates a self-guided textile discovery interface. For a Dubai catalogue kiosk, test Arabic and English content, right-to-left layout, and page resets with representative product records.',
    links: [{ label: 'View the BharatTex touchscreen', href: '/digital-experiences/bharattex' }, { label: 'Explore the push-to-learn display', href: '/digital-experiences/interactive-pavilion-exhibits' }],
  },
  'dubai/digital-pavilion-solutions': {
    text: 'Compare the photographed BharatTex media wall and kiosk with the puppet theatre and push-button display in the interactive pavilion showcase. Choose the right interaction for each station; confirm travel, hardware and installation responsibilities with the local production team.',
    links: [{ label: 'BharatTex visitor journey', href: '/digital-experiences/bharattex' }, { label: 'Illustrated pavilion exhibits', href: '/digital-experiences/interactive-pavilion-exhibits' }],
  },
}

const buyerLinks: Record<string, { text: string; links: Reference[] }> = {
  'best-ai-photo-booth-software': {
    text: 'If you are comparing software for a US event or a Dubai activation, confirm the supplier’s rendering concurrency, retry policy, local hardware and event-day support. Use the planning model with your own measured render time before selecting a plan.',
    links: [{ label: 'AI photo booth software for US events', href: '/usa/ai-photo-booth-software' }, { label: 'AI photo booth for Dubai events', href: '/dubai/ai-photo-booth' }, { label: 'AI portrait processing-capacity calculator', href: '/tools/ai-photo-booth-processing-capacity-calculator' }],
  },
  'ai-photo-booth-case-study': {
    text: 'Use the illustrated FILBo portfolio as a creative reference and the capacity model as a separate planning exercise. The scenario data are not measurements from FILBo.',
    links: [{ label: 'FILBo project gallery', href: '/digital-experiences/national-book-trust-filbo' }, { label: 'AI photo booth processing-capacity model', href: '/resources/ai-photo-booth-render-capacity' }],
  },
  'visitor-analytics': {
    text: 'For exhibitions in Dubai, prepare a zone map, an agreed definition of unique visits and a test of repeat crossings. Compare device counts to a manual sample before reporting results.',
    links: [{ label: 'Exhibition visitor tracking for Dubai stands', href: '/dubai/exhibition-visitor-tracking' }],
  },
  'brand-activation-ideas': {
    text: 'Planning a smaller US booth or a Dubai activation? Start with your intended guest action and brief the local production partner on equipment, access times and the measurable handoff.',
    links: [{ label: 'US experiential marketing technology', href: '/usa/experiential-marketing-technology' }, { label: 'Dubai brand activation technology', href: '/dubai/brand-activation-technology' }],
  },
  'interactive-exhibition-displays': {
    text: 'Review the local hardware and software responsibilities before selecting a large display and a smaller interactive kiosk.',
    links: [{ label: 'Digital pavilion design for Dubai', href: '/dubai/digital-pavilion-solutions' }, { label: 'Trade show technology for US exhibitors', href: '/usa/trade-show-technology' }],
  },
}

function References({ links }: { links: Reference[] }) {
  return <ul className="mt-4 space-y-3">{links.map(link => <li key={link.href}><Link className="inline-block py-1 font-medium underline underline-offset-4" href={link.href}>{link.label}</Link></li>)}</ul>
}

export function hasProjectEvidence(slug: string) {
  return Object.hasOwn(projectNotes, slug)
}

export function ProjectEvidence({ slug }: { slug: string }) {
  const note = hasProjectEvidence(slug) ? projectNotes[slug] : undefined
  if (!note) return null
  return <section className="mt-14 border-t border-current/20 pt-10">
    <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Project design and evidence</h2>
    <dl className="mt-6 grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-current/20 p-6"><dt className="font-semibold">Design objective</dt><dd className="mt-3 leading-relaxed">{note.objective}</dd></div>
      <div className="rounded-2xl border border-current/20 p-6"><dt className="font-semibold">What the published gallery shows</dt><dd className="mt-3 leading-relaxed">{note.evidence}</dd></div>
      <div className="rounded-2xl border border-current/20 p-6 md:col-span-2"><dt className="font-semibold">How to evaluate a similar project</dt><dd className="mt-3 leading-relaxed">{note.measure}</dd></div>
    </dl>
    <p className="mt-5 text-sm leading-relaxed">This case study documents the installation and design scope. Verified attendance, conversion and ROI figures have not been published here; the measurement suggestions are for future planning.</p>
    <References links={note.links} />
  </section>
}

export function MarketEvidence({ market, slug }: { market: string; slug: string }) {
  const key = market + '/' + slug
  const note = Object.hasOwn(marketNotes, key) ? marketNotes[key] : undefined
  if (!note) return null
  return <section className="mt-12 rounded-2xl border border-current/20 p-6 sm:p-8">
    <h2 className="text-2xl font-semibold">Project examples and practical planning</h2>
    <p className="mt-3 max-w-3xl leading-relaxed">{note.text}</p>
    <References links={note.links} />
  </section>
}

export function InternationalBuyerLinks({ slug }: { slug: string }) {
  const note = Object.hasOwn(buyerLinks, slug) ? buyerLinks[slug] : undefined
  if (!note) return null
  return <section className="mt-10 border-t border-current/20 pt-8">
    <h2 className="text-2xl font-semibold">Plan your own event</h2>
    <p className="mt-3 leading-relaxed">{note.text}</p>
    <References links={note.links} />
  </section>
}
