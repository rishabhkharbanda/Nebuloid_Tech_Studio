// Repair only the observed broken CMS canonicals. Preserve other editorial choices.
const formerPaths = new Map([
  ['interactive-websites-engaging-digital-experiences', '/insights/interactive-websites-turning-ordinary-browsing-into-engaging-digital-experiences'],
  ['event-technology-company-in-india', '/insights/insightsevent-technology-company-india'],
  ['interactive-product-demonstrations', '/insights/interactive-product-demonstrations-turning-product-features-into-hands-on-experiences'],
  ['digital-twins-for-events', '/insights/digital-twins-for-events-how-virtual-replicas-improve-planning-and-engagement'],
  ['phygital-experiences-2026', '/insights/phygital-experiences-in-2026-how-brands-connect-physical-and-digital-engagement'],
  ['website-traffic-but-no-leads-7-problems-to-fix', '/insights/why-your-website-gets-traffic-but-no-leads-7-problems-to-fix'],
])

export function canonicalArticlePath(slug: string, path?: string | null) {
  const actual = '/insights/' + slug
  const stale = formerPaths.get(slug)
  if (!path || (stale && (path === stale || path === 'https://www.nebuloidtechstudio.com' + stale))) return actual
  return path
}

type Guide = {
  priorTitle: string
  priorDescription: string
  title: string
  description: string
  question?: string
  example?: string
  href: string
  label: string
}

const guides = new Map<string, Guide>([
  ['brand-activation-ideas', {
    priorTitle: "Brand Activation Ideas",
    priorDescription: "Creative brand activation ideas for events, retail pop-ups, and campaigns, using interactive technology to drive engagement.",
    title: "Brand Activation Ideas for Pop-Ups and Retail Events",
    description: "Compare brand activation technology for retail pop-ups, from interactive product demos to photo booths. Choose a format based on what you want visitors to do.",
    question: "Which technology works for an in-store activation?",
    example: "For a skincare pop-up, let shoppers compare two products on a touchscreen and scan a code to save their choices. If sampling is the goal, give staff a count of samples collected alongside the number of screen sessions.",
    href: '/event-solutions/brand-activation-technology',
    label: "Plan a brand activation",
  }],
  ['best-ai-photo-booth-software', {
    priorTitle: "Best AI Photo Booth Software: What to Look For",
    priorDescription: "A practical checklist for evaluating AI photo booth software, from generation quality and speed to branding flexibility and delivery options.",
    title: "Best AI Photo Booth Software for Events: Buyer’s Guide",
    description: "Compare AI photo booth software and apps on portrait quality, delivery speed, branding and data handling. Use a live test to shortlist a platform.",
    question: "How to test an AI photo booth app before booking",
    example: "Ask each supplier to process ten portraits on the same connection. Time the wait from capture to download, record failed deliveries and check whether the last guest waits longer than the first. Repeat with a group photo and your own brand artwork.",
    href: '/usa/ai-photo-booth-software',
    label: "Explore custom AI photo booth software",
  }],
  ['website-traffic-but-no-leads-7-problems-to-fix', {
    priorTitle: "Why Your Website Gets Traffic but No Leads: 7 Problems to Fix",
    priorDescription: "Discover why Website Traffic but No Leads is a common problem and learn 7 practical ways to improve website conversions, user experience, and lead generation.",
    title: "Website Traffic but No Leads? 7 Fixes to Try",
    description: "Getting website traffic but no calls or enquiries? Check your search intent, mobile layout, calls to action and forms to find where potential customers leave.",
    question: "Is the problem traffic, the form or tracking?",
    example: "Pick one high-traffic page. Compare its search queries with the offer, then follow the enquiry path on a phone. If form starts are high but submissions are low, check validation errors. If enquiries reach your inbox but analytics stays flat, check the success event.",
    href: '/insights/landing-page-optimization-10-ways-to-increase-conversions',
    label: "Review your landing page",
  }],
  ['website-speed-optimization-10-ways-to-improve-loading-time', {
    priorTitle: "Website Speed Optimization: 10 Ways to Improve Loading Time",
    priorDescription: "Discover 10 effective website speed optimization techniques to reduce loading time, improve Core Web Vitals, boost user experience, and enhance your website's SEO performance.",
    title: "Website Speed Optimization: 10 Ways to Load Faster",
    description: "Find what slows your website down. Review images, scripts and caching, then use Core Web Vitals to check whether your changes improve the visitor experience.",
    question: "Where should an online store start?",
    example: "Test a collection page and a product page separately on mobile. A grid may load dozens of thumbnails while a product page waits for one large photo. Resize the images for their display widths, then repeat the same test before changing scripts.",
    href: '/insights/core-web-vitals-explained-how-to-improve-website-performance',
    label: "Measure changes with Core Web Vitals",
  }],
  ['what-is-an-ai-selfie-booth-features-benefits-and-how-it-works', {
    priorTitle: "What Is an AI Selfie Booth? Features, Benefits and How It Works",
    priorDescription: "Discover what an AI selfie booth is, how it works, its key features, and benefits for weddings, parties, and corporate events.",
    title: "What Is an AI Selfie Booth? How It Works at Events",
    description: "See how an AI selfie booth turns a guest photo into a themed portrait. Plan the capture, style choices and delivery for a wedding or brand activation.",
    question: "What should guests see before taking a photo?",
    example: "Show a sample portrait and explain how guests can download or delete their image. At a brand activation, put the collection QR code on a separate screen so the next guest can start while the previous portrait is processing.",
    href: '/insights/best-ai-photo-booth-software',
    label: "Compare AI photo booth software",
  }],
  ['interactive-exhibition-displays', {
    priorTitle: "Interactive Exhibition Displays",
    priorDescription: "How interactive displays at exhibitions engage visitors through touch, motion, and personalised content.",
    title: "Interactive Displays for Exhibitions: Touch or Motion?",
    description: "Compare touchscreens and motion-controlled displays for exhibition stands. Use viewing distance, available space and demo time to plan the setup.",
    question: "Does your stand have room for motion controls?",
    example: "Mark the player area and the queue on the floor. Walk through the queue while a teammate plays. If passers-by trigger the sensor, move it away from the aisle or use a touch display for individual product comparisons.",
    href: '/event-solutions/interactive-exhibition-solutions',
    label: "Plan an interactive exhibition stand",
  }],
  ['product-launch-ideas', {
    priorTitle: "Product Launch Ideas",
    priorDescription: "Creative product launch ideas combining interactive technology, immersive design, and memorable guest experiences.",
    title: "Tech Product Launch Events: Reveal and Demo Ideas",
    description: "Plan a tech product launch with a live reveal, hands-on demo stations and a follow-up visitors can use. See how to connect each part of the event.",
    question: "What should follow a live product reveal?",
    example: "For a software launch, show one customer task on stage. Give guests a sample account at a demo station to try the same task. Offer a follow-up walkthrough based on the feature they chose, and count booked meetings separately from demo plays.",
    href: '/insights/brand-activation-ideas',
    label: "Explore more activation ideas",
  }],
  ['visitor-analytics', {
    priorTitle: "Visitor Analytics",
    priorDescription: "How exhibitors and organisers use visitor analytics to understand footfall, dwell time, and engagement across an exhibition floor.",
    title: "Exhibition Visitor Tracking: Footfall and Dwell Time",
    description: "Learn how to track visitors across exhibition stands, compare dwell time by zone and distinguish repeat entries from individual visitors and sales enquiries.",
    question: "How many visitors did the booth actually attract?",
    example: "If a counter records 300 entries and staff cross the sensor 40 times, the remaining 260 entries can still include repeat visits. Report entries separately from unique badge scans, and compare demo completions with meeting requests.",
    href: '/dubai/exhibition-visitor-tracking',
    label: "Plan visitor tracking for a Dubai exhibition",
  }],
  ['smart-event-check-in-systems-how-technology-is-improving-guest-registration', {
    priorTitle: "Smart Event Check-In Systems: How Technology Is Improving Guest Registration",
    priorDescription: "Discover how smart event check-in systems use digital registration, self-service kiosks and automation to create faster, smoother guest experiences at events.",
    title: "Event Check-In Technology: QR Codes, Badges and Kiosks",
    description: "Compare smart event registration options, from QR scanning to self-service kiosks. Plan badge collection and handle missing registrations during busy arrivals.",
    question: "How many check-in stations do you need?",
    example: "At 20 seconds per guest, a station can process at most 90 guests in 30 minutes. If 300 guests arrive together, plan at least four stations for that half hour. Rehearse badge printing and give registration problems a separate desk.",
    href: '/event-solutions/event-registration-india',
    label: "Plan event registration",
  }],
  ['digital-twins-for-events', {
    priorTitle: "Digital Twins for Events: How Virtual Replicas Improve Planning and Engagement",
    priorDescription: "Discover how digital twins for events help organizers visualize venues, improve event planning, coordinate teams, and create more engaging visitor experiences.",
    title: "Digital Twins for Events and Venue Planning",
    description: "See how a digital twin can help teams test sightlines, crowd routes and exhibit layouts before a large venue opens. Try a simple rehearsal scenario.",
    question: "How would you test a convention centre layout?",
    example: "Place a registration queue, a product demo and a meeting area in the model. Simulate the end of a keynote and compare two routes from the auditorium to the stands. Validate the preferred route with a physical venue walkthrough.",
    href: '/insights/visitor-analytics',
    label: "Measure visitor movement during the show",
  }],
  ['what-is-experiential-marketing-and-how-can-technology-improve-it', {
    priorTitle: "What Is Experiential Marketing, and How Can Technology Improve It?",
    priorDescription: "A full explanation of experiential marketing and how AI, interactive kiosks, and digital activations make it more engaging and measurable.",
    title: "Experiential Marketing Technology: Examples and Uses",
    description: "Explore how interactive displays, games and digital experiences support a campaign. Match each format to a visitor action you can measure.",
    href: '/insights/brand-activation-ideas',
    label: "See brand activation ideas",
  }],
  ['phygital-experiences-2026', {
    priorTitle: "Phygital Experiences in 2026: How Brands Connect Physical and Digital Engagement",
    priorDescription: "Phygital experiences combine physical spaces with digital engagement through interactive displays, QR technology, and immersive brand experiences in 2026.",
    title: "Phygital Experiences: QR Codes and Pop-Up Activations",
    description: "See how a physical display can lead to a digital product demo, saved shortlist or follow-up. Explore phygital activations for retail spaces and exhibitions.",
    href: '/insights/interactive-exhibition-displays',
    label: "Compare exhibition displays",
  }],
  ['ai-background-generation-explained', {
    priorTitle: "AI Background Generation Explained",
    priorDescription: "Understand how AI background and scene generation works behind AI photo booths and digital experiences, and why it produces more realistic results than filters.",
    title: "How AI Photo Booths Add Backgrounds to Portraits",
    description: "Learn how an AI photo booth separates guests from the scene, applies a new background and handles details like hair, glasses and group portraits.",
    question: "How do you check the edges of a portrait?",
    example: "Take test photos with loose hair, glasses and two guests standing close together. Zoom in around the frames and between shoulders. If parts of the original scene remain, adjust the lighting and retest before approving the background.",
    href: '/insights/what-is-an-ai-selfie-booth-features-benefits-and-how-it-works',
    label: "Explore the guest experience",
  }],
  ['geo-vs-seo-how-to-make-your-business-visible-in-ai-search', {
    priorTitle: "GEO vs. SEO: How to Make Your Business Visible in AI Search",
    priorDescription: "Discover the difference between GEO and SEO and learn how to improve business visibility in AI-powered search results and traditional search engines.",
    title: "GEO vs SEO: Improving Visibility in AI Search",
    description: "Compare SEO and generative engine optimization for a business website. Find out where the two overlap and how to make service information easier to understand.",
    href: '/insights/website-traffic-but-no-leads-7-problems-to-fix',
    label: "Turn website traffic into enquiries",
  }],
  ['core-web-vitals-explained-how-to-improve-website-performance', {
    priorTitle: "Core Web Vitals Explained: How to Improve Website Performance",
    priorDescription: "Learn what Core Web Vitals are and discover practical ways to improve website speed, user experience, loading performance, and SEO rankings.",
    title: "How to Improve Core Web Vitals and Website Speed",
    description: "Understand LCP, INP and CLS. Learn how to identify delays, improve responsiveness and prevent layout shifts on pages your customers use.",
    href: '/insights/website-speed-optimization-10-ways-to-improve-loading-time',
    label: "Try the website speed checklist",
  }],
  ['what-is-an-ai-photo-booth-and-how-does-it-work', {
    priorTitle: "What Is an AI Photo Booth and How Does It Work?",
    priorDescription: "A complete explanation of what an AI photo booth is, how the technology works, and why it",
    title: "AI Photo Booths for Events: From Camera to Portrait",
    description: "Explore the camera, software and delivery setup behind an AI photo booth. See how a guest’s image becomes a branded portrait at an event.",
    href: '/insights/ai-background-generation-explained',
    label: "Learn how portrait backgrounds work",
  }],
  ['interactive-exhibition-technology-trends-in-2026', {
    priorTitle: "Interactive Exhibition Technology Trends in 2026",
    priorDescription: "Explore interactive exhibition technology trends in 2026, including touchscreens, AI-powered experiences, gamification, and visitor engagement strategies.",
    title: "Interactive Exhibition Technology Trends in 2026",
    description: "Explore touchscreen kiosks, AI portraits and games for exhibition stands. Compare how each experience works for visitors and what makes a demo worth sharing.",
    href: '/insights/interactive-exhibition-displays',
    label: "Compare touch and motion displays",
  }],
  ['landing-page-optimization-10-ways-to-increase-conversions', {
    priorTitle: "Landing Page Optimization: 10 Ways to Increase Conversions",
    priorDescription: "Learn landing page optimization techniques to improve conversions, strengthen user experience, and turn more website visitors into potential customers.",
    title: "Landing Page Optimization: 10 Ways to Increase Conversions",
    description: "Review your headline, calls to action, mobile experience and form. Learn how to measure where visitors leave and test changes to improve conversions.",
    href: '/insights/website-traffic-but-no-leads-7-problems-to-fix',
    label: "Diagnose missing enquiries",
  }],
])

export function articleGuide(slug: string) {
  return guides.get(slug)
}

export function searchSnippet(slug: string, title: string, description: string) {
  const guide = articleGuide(slug)
  const original = title.replace(/\s*\|\s*Nebuloid Tech Studio\s*$/i, '').trim()
  return {
    title: guide && original === guide.priorTitle ? guide.title : title,
    description: guide && description.trim() === guide.priorDescription ? guide.description : description,
  }
}
