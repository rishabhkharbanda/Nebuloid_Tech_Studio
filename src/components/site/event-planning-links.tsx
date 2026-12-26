import Link from 'next/link'

const tasks = [
  ['Choose a brand activation', '/insights/brand-activation-ideas', 'Compare product trials, pop-ups and interactive games.'],
  ['Plan an exhibition stand', '/insights/interactive-exhibition-displays', 'Choose a touchscreen or a motion display for your space.'],
  ['Compare AI photo booth software', '/insights/best-ai-photo-booth-software', 'Check portrait quality, delivery time and guest capacity.'],
  ['Estimate check-in staffing', '/tools/event-registration-staffing-calculator', 'Size the registration team for your busiest arrival window.'],
  ['Track exhibition visitors', '/insights/visitor-analytics', 'Separate repeat visits from enquiries and booked meetings.'],
  ['Plan a Delhi NCR event', '/event-solutions/event-technology-company-delhi', 'Prepare a local brief for equipment, installation and guest flow.'],
]

export function EventPlanningLinks() {
  return (
    <section aria-labelledby="planning-title" className="relative z-10 bg-[#090909] text-[#F1E9DB]">
      <div className="content-grid px-6 py-12 md:px-10 lg:px-16">
        <h2 id="planning-title" className="text-3xl font-semibold tracking-tight md:text-4xl">What are you planning?</h2>
        <p className="mt-3 max-w-2xl leading-relaxed">
          Nebuloid Tech Studio builds event technology in Gurugram, India. Start with a practical guide for your exhibition, conference or brand activation.
        </p>
        <ul className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map(([label, href, description]) => (
            <li key={href} className="border-t border-current/20">
              <Link href={href} prefetch={false} className="group block py-5">
                <span className="text-lg font-semibold group-hover:underline">{label} <span aria-hidden>↗</span></span>
                <span className="mt-1 block text-sm leading-relaxed">{description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="mt-3 inline-block py-3 font-semibold underline underline-offset-4" href="/event-solutions">
          Browse event solutions for India, Dubai and the US
        </Link>
      </div>
    </section>
  )
}
