import Link from 'next/link'

const briefs: Record<string, { href: string; label: string; copy: string }> = {
  "hybrid-event-technology": {
    "href": "/india/hybrid-town-halls",
    "label": "Rehearse a hybrid town hall",
    "copy": "Measure the delay at your most distant office before deciding how long to keep a live poll open."
  },
  "best-ai-photo-booth-software": {
    "href": "/usa/ai-photo-booth-app",
    "label": "Compare three photo booth setups",
    "copy": "Run the same ten portraits on a tablet, a guest phone and a tethered laptop. Compare the slowest delivery as well as the median."
  },
  "brand-activation-ideas": {
    "href": "/event-solutions/pop-up-brand-activations",
    "label": "Plan a retail pop-up",
    "copy": "Decide where a shopper will stop, how long a product trial takes and who will help when two groups arrive together."
  },
  "wayfinding-kiosks": {
    "href": "/event-solutions/indoor-event-wayfinding",
    "label": "Map an indoor visitor route",
    "copy": "Walk from registration to a session room. Mark each junction where a first-time visitor needs a decision or a direction."
  },
  "measuring-experiential-marketing-roi": {
    "href": "/event-solutions/sponsor-activations",
    "label": "Set a sponsor reporting goal",
    "copy": "Agree which action the sponsor values before you count interactions. A product trial and a booked meeting answer different questions."
  },
  "trade-show-games": {
    "href": "/event-solutions/trade-show-prize-wheel",
    "label": "Set up a prize wheel",
    "copy": "Budget prizes for the busiest hour and decide what the screen should show when the last reward has been claimed."
  },
  "ai-photo-booth-ideas-for-events": {
    "href": "/event-solutions/ai-trading-card-booth",
    "label": "Design a personalised trading card",
    "copy": "Choose the portrait crop and check that the longest guest name fits the printed card before opening the queue."
  },
  "immersive-brand-experiences": {
    "href": "/event-solutions/digital-graffiti-wall",
    "label": "Plan a shared digital canvas",
    "copy": "Decide how a host will approve contributions and clear the wall between groups while preserving finished artwork."
  },
  "interactive-conferences": {
    "href": "/event-solutions/audience-polling",
    "label": "Run an audience poll",
    "copy": "Give the moderator a cue to close voting and a follow-up question for each likely result."
  },
  "interactive-exhibition-displays": {
    "href": "/event-solutions/touchscreen-product-catalogue",
    "label": "Build a touchscreen product catalogue",
    "copy": "Start with two products a buyer often compares. Put the differences side by side and let the visitor save a shortlist."
  },
  "how-does-an-ai-photo-booth-work": {
    "href": "/event-solutions/event-photo-sharing",
    "label": "Choose a photo delivery method",
    "copy": "Test what happens when a guest closes the download screen early or leaves the booth without a mobile signal."
  },
  "event-gamification": {
    "href": "/event-solutions/in-game-promotions",
    "label": "Estimate sponsor exposure during play",
    "copy": "Use the sponsorship calculator to separate the number of rounds from the number of people who see a branded moment."
  },
  "exhibition-booth-ideas": {
    "href": "/event-solutions/trade-show-booth-design",
    "label": "Sketch the booth layout",
    "copy": "Place the demonstration, waiting area and meeting table on one drawing. Check that a queue leaves the aisle open."
  },
  "employee-engagement-activities": {
    "href": "/india/tech-park-brand-activations",
    "label": "Plan a tech park challenge",
    "copy": "Use the office lunch window, round length and team size to calculate how many employees can take part."
  },
  "ai-photo-booth-hardware-guide": {
    "href": "/india/ai-selfie-booth-printing",
    "label": "Size a photo printing station",
    "copy": "Time a complete print cycle and include reloads. Compare that capacity with the number of guests expected just after a session ends."
  },
  "exhibition-lead-capture": {
    "href": "/india/exhibition-sample-tracking",
    "label": "Track samples after a trade fair",
    "copy": "Connect each requested variant to the right buyer and sales owner before handing off the enquiry."
  },
  "immersive-experiences": {
    "href": "/dubai/projected-storybooks",
    "label": "Plan an interactive storybook",
    "copy": "Test one spread in show lighting and check both Arabic and English reading directions before animating the full book."
  },
  "product-launch-ideas": {
    "href": "/dubai/object-projection-mapping",
    "label": "Prepare a projected product reveal",
    "copy": "Use a sample of the real surface to check how the projected colours look under stage lights."
  },
  "interactive-brand-activations": {
    "href": "/usa/mobile-brand-activation-tours",
    "label": "Take an activation on tour",
    "copy": "Rehearse the smallest venue setup first. Compare completed sessions per staffed hour when stops run for different lengths of time."
  },
  "visitor-analytics": {
    "href": "/event-solutions/exhibition-footfall",
    "label": "Audit your footfall report",
    "copy": "Check whether the counter includes staff movements and return visits before using its total to calculate a conversion rate."
  },
  "smart-event-check-in-systems-how-technology-is-improving-guest-registration": {
    "href": "/event-solutions/badge-printing",
    "label": "Test badge printing at peak arrival",
    "copy": "Time a reprint as well as a first print. Give exceptions their own desk so a spelling correction does not stall the main queue."
  }
}

export function RelatedBrief({ slug }: { slug: string }) {
  if (!Object.hasOwn(briefs, slug)) return null
  const brief = briefs[slug]
  return (
    <div className="mt-8 rounded-2xl border border-current/20 p-5 sm:p-7">
      <Link href={brief.href} className="inline-block py-2 text-xl font-semibold underline underline-offset-4">
        {brief.label} <span aria-hidden>↗</span>
      </Link>
      <p className="mt-2 max-w-prose leading-relaxed">{brief.copy}</p>
    </div>
  )
}
