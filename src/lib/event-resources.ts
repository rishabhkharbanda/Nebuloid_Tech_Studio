export const resources = [
  {
    "slug": "event-budget",
    "title": "Event budget template",
    "description": "Plan 18 cost lines, track supplier quotes and compare actual spend against the approved budget in Excel.",
    "tool": 0,
    "first": "Set one currency for the entire workbook. Include freight, travel, staff time and venue utilities even if another department pays the invoice. Replace unused rows with your own labels.",
    "second": "Enter units and unit prices in yellow, then enter actual invoices. A negative balance flags overspend. Two screens at 800 each with a final bill of 1,720 produce a balance of −120.",
    "limit": "",
    "file": "event-budget.xlsx"
  },
  {
    "slug": "exhibition-checklist",
    "title": "Printable exhibition checklist",
    "description": "Take a one-page, 16-point checklist to the stand build, opening rehearsal and handover after the show.",
    "tool": 4,
    "first": "Print a copy for each area lead. Agree who can sign off power, access, freight and the technical rehearsal. Write the next unresolved action and its deadline at the foot of the page.",
    "second": "At rehearsal, use a test visitor record and follow it through to the sales owner. Remove the record afterwards. If the handoff fails, record a fallback and name the person who will retest it.",
    "limit": "",
    "file": "exhibition-checklist.pdf"
  },
  {
    "slug": "event-proposal",
    "title": "Event proposal PowerPoint template",
    "description": "Edit seven slides covering the concept, visitor experience, equipment, delivery dates, pricing and approvals.",
    "tool": 2,
    "first": "Replace each bracketed prompt with details from the client brief. Start with a visitor action you can measure, then use the experience slide to describe how the stand encourages it.",
    "second": "For a product launch, count completed demos and follow-up meetings separately. Add who records each outcome, then make the last slide specific about what the client needs to approve.",
    "limit": "",
    "file": "event-proposal.pptx"
  },
  {
    "slug": "marketing-calendar-2027",
    "title": "2027 event marketing calendar",
    "description": "Enter a show date for each month in Excel to calculate briefing, promotion, rehearsal and follow-up deadlines.",
    "tool": 4,
    "first": "Replace the monthly prompts with confirmed campaigns. Each event date creates deadlines 56, 28 and 7 days before the show and one day after it. The schedule uses calendar days.",
    "second": "For a Dubai exhibition and a US roadshow, duplicate the sheet for each market. Check local holidays, venue deadlines and travel time before assigning owners. Dates are yours to enter.",
    "limit": "",
    "file": "marketing-calendar-2027.xlsx"
  },
  {
    "slug": "stall-design-brief",
    "title": "Exhibition stall design brief template",
    "description": "Give stand designers a one-page brief for space, traffic flow, technical requirements and itemised pricing.",
    "tool": 2,
    "first": "Attach the organiser’s floor plan. Mark the open sides, the direction visitors approach from, the queue and the route to the exit. Record the approved build height and move-in window.",
    "second": "Ask each contractor to price the same scope. A quote that excludes storage, teardown or power can look cheaper until those costs are added. Flag optional equipment on a separate line.",
    "limit": "",
    "file": "stall-design-brief.pdf"
  },
  {
    "slug": "event-roi-report",
    "title": "Post-event ROI report template",
    "description": "Calculate gross profit, return on event spend, break-even sales and cost per qualified enquiry in Excel.",
    "tool": 0,
    "first": "Select one reporting period and a consistent attribution rule. Enter revenue from closed business, replace the sample margin and record open pipeline separately. Leave unconfirmed sales out of revenue.",
    "second": "With 10,000 in spend and 30,000 in sales at 40% gross margin, gross profit is 12,000. The remaining 2,000 gives a 20% return. A zero cost leaves ROI blank.",
    "limit": "",
    "file": "event-roi-report.xlsx"
  },
  {
    "slug": "booth-comparison",
    "title": "AI photo booth comparison guide",
    "description": "Compare AI portraits, branded overlays, print and mobile delivery with a consistent test and a vendor scorecard.",
    "tool": 5,
    "first": "Separate the image effect from how the guest receives it. A portrait can be printed or delivered by phone. Compare both routes using the same lighting, test group and output dimensions.",
    "second": "Time ten consecutive sessions with each vendor. Log retakes, failed deliveries and reset time. Check access controls before scoring a quote and include staff, print supplies and overtime.",
    "limit": "",
    "file": "booth-comparison.pdf"
  },
  {
    "slug": "registration-capacity",
    "title": "How many check-in desks does an event need?",
    "description": "A staffing model for 12 arrival scenarios shows how slower check-in affects the number of desks needed in a 15-minute rush.",
    "tool": 3,
    "first": "For 120 arrivals in 15 minutes, increasing service time from 30 to 45 seconds raises the estimate from five desks to eight. At 240 arrivals the same change raises it from ten to fifteen.",
    "second": "Multiply arrivals by seconds per check-in. Divide by 720 (900 seconds × 80% target utilisation) and round up. The CSV covers 60, 120, 180 and 240 arrivals at 20, 30 and 45 seconds each.",
    "limit": "These are modelled scenarios. They assume evenly shared demand and independent desks. Bursts, shared printers and exceptions can increase waits. Time real check-ins and test the busiest interval separately.",
    "file": "registration-capacity.csv"
  },
  {
    "slug": "photo-booth-capacity",
    "title": "How many guests can a photo booth serve per hour?",
    "description": "Compare 12 scenarios for one to three stations and session times from 45 to 120 seconds, including reset.",
    "tool": 5,
    "first": "At 90 seconds per session, two stations can complete 64 sessions per hour. Reducing that cycle to 60 seconds brings capacity to 96, the same as adding a third 90-second station.",
    "second": "Reserve 12 minutes per hour for delays. Divide 2,880 available seconds by the full cycle time, round down to complete sessions and multiply by independent stations. The CSV tests 45, 60, 90 and 120 seconds.",
    "limit": "These are modelled scenarios with one guest per session. A shared printer or processing queue can reduce capacity. Measure time from welcome to reset, including any wait that keeps the next guest from starting.",
    "file": "photo-booth-capacity.csv"
  },
  {
    slug: 'ai-photo-booth-render-capacity',
    title: 'AI photo booth rendering capacity: 12 modelled scenarios',
    description: 'Compare 12 hypothetical peak portrait volumes and render times to estimate how many independent processing slots are needed.',
    tool: 14,
    first: 'At 80% target utilisation and 120 portraits per hour, a 15-second render needs one slot, a 30-second render needs two and a 60-second render needs three. At 240 portraits per hour and 90 seconds per render, eight slots are needed. Reducing measured render time can reduce the number of concurrent slots required.',
    second: 'Vary portrait demand across 60, 120 and 240 requests per hour and render duration across 15, 30, 60 and 90 seconds. Use a 60-minute peak window and 80% target utilisation. Required concurrent slots = round up(peak portraits × seconds per render ÷ 2,880). Each row includes the modelled hourly capacity at that slot count, rounded down. Compare against your own measured request latency and provider concurrency limit.',
    limit: 'This is an original mathematical planning model, not a survey, supplier performance test or measured event data. It assumes independent processing slots, a steady flow, uniform render duration and no shared bottleneck. Bursty arrivals, upload/download latency, retries, API quotas, moderation and local network interruptions are not modelled. It does not estimate individual guest waiting times. Validate with a peak-load rehearsal.',
    file: 'ai-photo-booth-render-capacity.csv',
  }
]
