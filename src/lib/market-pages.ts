import { regionalGuides } from './regional-guides'

export const markets = { usa: 'United States', dubai: 'Dubai', india: 'India' } as const
export type Market = keyof typeof markets
export type MarketPage = {
  market: Market
  slug: string
  title: string
  image: string
  imageAlt?: string
  steps?: { name: string; text: string }[]
  resource?: { label: string; href: string }
  intro: string
  heading: string
  example: string
  brief: string[]
  question: string
  answer: string
  related: string
  source?: string
}

export const marketPages: MarketPage[] = [
  {
    market: "usa",
    slug: "trade-show-technology",
    title: "Trade Show Technology for US Exhibitors",
    image: "/assets/site-content/interactive-installations.jpg",
    intro: "Plan the screens, demos and lead handoff for a US trade show booth with Nebuloid’s software team in India.",
    heading: "Design around the busiest ten minutes",
    example: "If 30 visitors arrive in ten minutes, one two-minute demo serves only five of them. Let the aisle screen explain the product, offer a short self-guided demo and reserve longer comparisons for a meeting table. Count completed demos separately from meeting requests.",
    brief: [
      "Booth footprint and open sides",
      "Expected peak arrivals and demo length",
      "Screen inventory and show services contact"
    ],
    question: "What should we test before shipping?",
    answer: "Run the demo on the rental PC at its actual resolution. Disconnect the network, restart the machine and check that a staff member can bring the booth back to its opening screen.",
    related: "trade-show-lead-capture"
  },
  {
    market: "usa",
    slug: "interactive-trade-show-games",
    title: "Interactive Trade Show Games for US Booths",
    image: "/assets/site-content/led-wall-content.webp",
    intro: "Compare a timed product challenge with a team game for your US exhibit. Plan player capacity, scoring and a natural handoff to sales.",
    heading: "Build a game around a buying decision",
    example: "For a packaging brand, ask players to pack a virtual shipment with the fewest empty spaces. Show the waste saved at the end and let a rep demonstrate the carton that achieved it. Use a short solo round for walk-ups and a team round for scheduled groups.",
    brief: [
      "Product benefit to teach",
      "Round length and reset time",
      "Scoring rules and prize approval"
    ],
    question: "How many people can play per hour?",
    answer: "A 45-second round with a 15-second reset allows up to 60 turns per station per hour. Allow extra time for instructions and run prize collection off to the side.",
    related: "las-vegas-trade-show-activations"
  },
  {
    market: "usa",
    slug: "ai-photo-booth-software",
    title: "AI Photo Booth Software for US Events",
    image: "/assets/site-content/ai-photo-booth-event.png",
    intro: "Commission a branded AI portrait experience for your US event. Plan the camera workflow, creative approvals and private photo delivery.",
    heading: "Keep the camera free while portraits render",
    example: "Show approved style previews before capture. Give each guest a private retrieval code and move processing to a separate queue. If generation slows, let the guest choose a branded original. Test the fallback with the same lighting and camera as the show.",
    brief: [
      "Camera model and portrait orientation",
      "Approved sample styles and usage terms",
      "Delivery method and deletion schedule"
    ],
    question: "Do guests have to provide an email?",
    answer: "A temporary QR download can deliver a portrait without an email form. Agree on link expiry and keep marketing permission separate from image delivery.",
    related: "experiential-marketing-technology"
  },
  {
    market: "usa",
    slug: "experiential-marketing-technology",
    title: "Experiential Marketing Technology for US Campaigns",
    image: "/assets/site-content/event-branding-creative-production.jpg",
    intro: "Turn a campaign idea into an interactive product experience that can travel between US pop-ups, retail events and trade shows.",
    heading: "Change the setup without changing the story",
    example: "A sneaker launch might use a full wall for a color studio in a flagship store and a tablet at smaller stops. Save each design as a shareable swatch with a product link. Record designs completed and product visits by stop to see which format earns interest.",
    brief: [
      "Creative concept and product assets",
      "Smallest and largest screen layouts",
      "Campaign locations and reporting goals"
    ],
    question: "How can a touring team update each stop?",
    answer: "Keep city names, featured products and QR destinations in a location file. Give the operator a preview screen and a way to restore the last approved version.",
    related: "event-technology-for-agencies"
  },
  {
    market: "usa",
    slug: "trade-show-lead-capture",
    title: "Trade Show Lead Capture for US Exhibitors",
    image: "/assets/site-content/registration-guest-journey.jpg",
    intro: "Plan a booth lead capture flow that connects badge scans, product interests and follow-up requests to your sales process.",
    heading: "Give sales the context behind each scan",
    example: "After a demo, let a rep select the product, buyer priority and requested next step. A pricing request can go to the territory owner while a brochure request gets the selected document. Test with dummy records for repeat visits, missing emails and two reps scanning the same badge.",
    brief: [
      "Organizer’s scanner or API terms",
      "CRM fields and assignment rules",
      "Permission wording and export owner"
    ],
    question: "Can we work without badge access?",
    answer: "Yes. Use a short opt-in form or an approved file import. Agree on a unique record key, then reconcile scans, accepted requests and CRM imports before assigning follow-ups.",
    related: "interactive-trade-show-games"
  },
  {
    market: "usa",
    slug: "event-technology-for-agencies",
    title: "Event Technology Development for US Agencies",
    image: "/assets/site-content/touchscreen-kiosk.webp",
    intro: "Brief an India-based software team for a US agency pitch, interactive prototype or production build. Define who owns hardware, testing and support.",
    heading: "Make the pitch demo answer one risky question",
    example: "For a gesture-controlled launch, prototype the tracking distance first. Have the US production team mark the proposed visitor zone and record a test on the intended camera. Once the range works, lock the interaction and move into artwork and animation.",
    brief: [
      "Pitch date and approval milestones",
      "Device specifications and installation partner",
      "Time zone and escalation contacts"
    ],
    question: "What belongs in the production handoff?",
    answer: "Request a versioned build, installation notes, a test script and a rollback copy. Schedule a rehearsal during overlapping working hours and agree on any live support window separately.",
    related: "trade-show-technology"
  },
  {
    market: "usa",
    slug: "las-vegas-trade-show-activations",
    title: "Las Vegas Trade Show Activations",
    image: "/assets/site-content/interactive-installations.jpg",
    intro: "Plan a Las Vegas booth activation with a quick aisle demo, deeper product comparison and a rehearsal checklist for your local production crew.",
    heading: "Give passersby a reason to stop",
    example: "For a retail technology exhibit, let a visitor select a common checkout problem on a tablet. The wall plays the matching scenario while a rep opens the full demo on a second screen. Keep audio optional so adjacent presentations do not interrupt the story.",
    brief: [
      "Hotel or convention hall and booth number",
      "Aisle sightlines and display dimensions",
      "Pacific time load-in and sign-off window"
    ],
    question: "What if the venue connection arrives late?",
    answer: "Prepare a local sample dataset and a loop of the core demonstration. Label simulated transactions clearly and switch to live mode only after the production lead tests the connection.",
    related: "shoptalk-las-vegas-2027"
  },
  {
    market: "usa",
    slug: "orlando-exhibition-technology",
    title: "Orlando Exhibition Technology and AV Demos",
    image: "/assets/site-content/led-wall-content.webp",
    intro: "Design an interactive AV demonstration for an Orlando exhibition. Align the control interface, display feeds and reset sequence with your AV partner.",
    heading: "Make comparisons easy to repeat",
    example: "For a display manufacturer, use a tablet to switch the same clip between two processing modes. Keep source, playback position and brightness consistent. Put the active setting on the audience screen so a visitor joining halfway through can follow the comparison.",
    brief: [
      "Signal diagram and processor models",
      "Source formats and playback rights",
      "Rehearsal slot in Eastern time"
    ],
    question: "What if a control command fails?",
    answer: "Show the last confirmed state on the tablet. Give the operator a manual input switch and a known test pattern to isolate problems with the player, cable or processor.",
    related: "infocomm-orlando-2027"
  },
  {
    market: "usa",
    slug: "shoptalk-las-vegas-2027",
    title: "Shoptalk Spring 2027 Booth Ideas for Las Vegas",
    image: "/assets/site-content/touchscreen-kiosk.webp",
    intro: "Planning for March 22–24, 2027 at Mandalay Bay in Las Vegas? Show retail buyers how one change affects a shopper’s journey.",
    heading: "Let the buyer run a store scenario",
    example: "Start with an out-of-stock item. Let the visitor choose pickup, substitution or delivery and see what changes for the shopper and the store associate. End with a sample order summary and offer a walkthrough using the buyer’s own store format.",
    brief: [
      "Approved sample catalog",
      "Store and ecommerce personas",
      "Demo appointments and handoff owner"
    ],
    question: "What should the team measure?",
    answer: "Track scenarios completed, walkthroughs requested and meetings held as three separate counts. A completed sample order is a demo interaction, so keep it out of ecommerce revenue reports.",
    related: "trade-show-lead-capture",
    source: "https://spring.shoptalk.com/attendee-hub"
  },
  {
    market: "usa",
    slug: "infocomm-orlando-2027",
    title: "InfoComm 2027 Orlando Exhibit Planning Guide",
    image: "/assets/site-content/led-wall-content.webp",
    intro: "Prepare for the June 16–18, 2027 exhibits at Orange County Convention Center in Orlando with a hands-on signal routing demo.",
    heading: "Show integrators the source and destination",
    example: "Build a small routing matrix with a camera, media player and two displays. Visitors select a source and see the route light up on a signal diagram. Let an operator simulate a lost feed and walk through recovery using a backup source.",
    brief: [
      "Input and output list",
      "Approved failure simulation",
      "Technical presenter and reset procedure"
    ],
    question: "How do we serve both engineers and buyers?",
    answer: "Open with one button that switches the room layout. Offer a second view with signal details for engineers and a printable equipment summary for buyers.",
    related: "orlando-exhibition-technology",
    source: "https://www.infocommshow.org/"
  },
  {
    market: "dubai",
    slug: "event-technology-company",
    title: "Event Technology for Dubai Exhibitions",
    image: "/assets/site-content/interactive-installations.jpg",
    intro: "Work with Nebuloid’s India-based developers on interactive software for a Dubai stand. Plan the visitor journey with your local production company.",
    heading: "Agree on the stand layout before choosing screens",
    example: "For a corner stand, put a silent product selector at the open edge. Send each choice to a shared display, then offer a deeper discussion inside. Draw the queue and staff positions on the floor plan before committing to a screen size.",
    brief: [
      "Venue and stand drawing",
      "Expected languages and visitor groups",
      "Dubai installation contact and access hours"
    ],
    question: "Who supplies the equipment in Dubai?",
    answer: "Plan for your local production partner to source and install equipment. We can define software requirements and test the build against the proposed devices before the stand opens.",
    related: "interactive-kiosks"
  },
  {
    market: "dubai",
    slug: "ai-photo-booth",
    title: "AI Photo Booth Experiences for Dubai Events",
    image: "/assets/site-content/ai-photo-booth.jpg",
    intro: "Plan a branded AI photo booth for a Dubai launch or exhibition with Arabic and English prompts, portrait approvals and private downloads.",
    heading: "Separate the guest portrait from the public gallery",
    example: "At a tourism stand, visitors could choose a destination and preview a postcard treatment before capture. Offer a retake or delete option. Give the guest a private QR code and ask separately before displaying a portrait on the stand wall.",
    brief: [
      "Approved destination imagery",
      "Arabic and English copy reviewers",
      "Gallery moderation and deletion rules"
    ],
    question: "How do we review the creative before opening?",
    answer: "Test sample portraits across lighting conditions, skin tones and different head coverings. Check the logo and Arabic typography on a real phone, then approve a standard branded photo as a fallback.",
    related: "arabian-travel-market-2027"
  },
  {
    market: "dubai",
    slug: "interactive-exhibition-games",
    title: "Interactive Exhibition Games in Dubai",
    image: "/assets/site-content/interactive-installations.jpg",
    intro: "Design a bilingual game for a Dubai exhibition stand with short rounds, visible scoring and room for spectators.",
    heading: "Turn a logistics challenge into a team game",
    example: "One player chooses a route on a touchscreen while a teammate allocates cargo. The wall shows cost and travel time as the choices change. Finish with a route comparison that lets the exhibitor explain a real service advantage.",
    brief: [
      "Rules in both languages",
      "Player positions and viewing distance",
      "Prize policy and score reset schedule"
    ],
    question: "How can first-time visitors learn the controls?",
    answer: "Use an animated practice move before starting the timer. Keep a touch alternative for motion controls and show a sample round while the station is idle.",
    related: "interactive-led-walls"
  },
  {
    market: "dubai",
    slug: "brand-activation-technology",
    title: "Brand Activation Technology for Dubai Launches",
    image: "/assets/site-content/event-branding-creative-production.jpg",
    intro: "Plan a digital product reveal for a Dubai mall activation or corporate launch with audience input, presenter controls and a rehearsal plan.",
    heading: "Give the show caller control of the reveal",
    example: "Guests vote for a colour on their phones. The stage display gradually fills with the audience palette and the presenter triggers the final product film. Freeze voting before playback so late votes cannot interrupt the cue.",
    brief: [
      "Cue sheet and reveal time",
      "Voting capacity and network plan",
      "Approved film and backup playback device"
    ],
    question: "Can the show continue if voting stops?",
    answer: "Prepare a pre-approved neutral animation that the operator can trigger manually. Label any demonstration votes during rehearsals and clear them before guests arrive.",
    related: "interactive-led-walls"
  },
  {
    market: "dubai",
    slug: "interactive-kiosks",
    title: "Interactive Kiosk Software for Dubai Exhibitions",
    image: "/assets/site-content/touchscreen-kiosk.webp",
    intro: "Build a touchscreen catalogue or wayfinding kiosk for a Dubai exhibition. Scope Arabic layouts, offline content and daily updates.",
    heading: "Help a buyer compare two products",
    example: "Let visitors filter a catalogue by application and pin two products side by side. Show the differences first and provide a QR link to the selected data sheets. Clear the comparison after inactivity so the next guest starts with a clean screen.",
    brief: [
      "Touchscreen resolution and mounting height",
      "Product spreadsheet and document versions",
      "Approved translations and update owner"
    ],
    question: "What needs special testing in Arabic?",
    answer: "Check right-to-left navigation, mixed model numbers, units and long product labels. Test switching languages midway through a comparison without losing the selected items.",
    related: "seamless-dubai-2027"
  },
  {
    market: "dubai",
    slug: "exhibition-visitor-tracking",
    title: "Exhibition Visitor Tracking for Dubai Stands",
    image: "/assets/site-content/registration-guest-journey.jpg",
    intro: "Measure visits, demo participation and meeting requests across a Dubai exhibition stand. Choose between anonymous counts and opt-in visitor journeys.",
    heading: "Decide what each count means",
    example: "A person entering twice can create two entries. A family sharing a screen may complete one demo. Report entries and completed sessions separately. For a hosted tour, an optional QR pass can link stops without collecting contact details at each station.",
    brief: [
      "Zone map and entry points",
      "Definition of a visit and a repeat",
      "Data access, retention and reporting owners"
    ],
    question: "How can we check the numbers on opening day?",
    answer: "Run a short manual count at one entrance and compare it with the device log. Check staff crossings, groups and repeat entries before using the totals to compare zones.",
    related: "digital-pavilion-solutions"
  },
  {
    market: "dubai",
    slug: "interactive-led-walls",
    title: "Interactive LED Walls for Dubai Events",
    image: "/assets/site-content/led-wall-content.webp",
    intro: "Plan motion or touch interaction for a Dubai LED wall with your AV supplier. Match the software canvas to the processor and viewing distance.",
    heading: "Map the interaction to the physical wall",
    example: "For a skyline installation, a visitor points at a district to reveal a project film. Keep selectable areas within comfortable reach and move captions above the crowd. Mark a separate viewing zone so spectators do not accidentally trigger another scene.",
    brief: [
      "Exact pixel map and processor inputs",
      "Sensor location and clear floor area",
      "Idle loop and manual control device"
    ],
    question: "What should we test on the actual panels?",
    answer: "Use a numbered grid to find seams, cropping and reversed sections. Test response at both edges with people walking behind the player, then rehearse switching to a continuous video loop.",
    related: "brand-activation-technology"
  },
  {
    market: "dubai",
    slug: "digital-pavilion-solutions",
    title: "Digital Pavilion Design for Dubai Exhibitions",
    image: "/assets/site-content/interactive-installations.jpg",
    intro: "Plan a connected digital pavilion for Dubai with a shared welcome screen, sector stations and a guided route for delegations.",
    heading: "Give a delegation two ways through the pavilion",
    example: "Build a short hosted route around one overview film and two selected projects. Independent visitors can explore the full map at smaller stations. Assign each project a stable identifier so updated figures appear consistently across screens.",
    brief: [
      "Floor plan and delegation timings",
      "Sector content owners and approval dates",
      "Language versions and station inventory"
    ],
    question: "How can multiple teams approve updates?",
    answer: "Maintain a register of project names, sources, translations and approval status. Freeze a release for rehearsal and keep a dated backup for each device in case a late edit needs reverting.",
    related: "exhibition-visitor-tracking"
  },
  {
    market: "dubai",
    slug: "arabian-travel-market-2027",
    title: "Arabian Travel Market 2027 Dubai Stand Ideas",
    image: "/assets/site-content/touchscreen-kiosk.webp",
    intro: "Planning for 3–6 May 2027 at Dubai World Trade Centre? Help travel buyers build a sample itinerary and connect with the right destination partner.",
    heading: "Give a buyer a useful itinerary to take away",
    example: "Let the buyer choose a traveller profile, trip length and season. A map suggests a route with a short explanation for each stop. Offer a QR summary with the relevant partner contacts and flag any sample availability clearly.",
    brief: [
      "Approved destination map",
      "Seasonal restrictions and trip durations",
      "Partner directory and meeting links"
    ],
    question: "How should a shared tourism stand distribute enquiries?",
    answer: "Let buyers select the partners they want to hear from. Show those choices before submission and route each request to its named owner. Keep itinerary downloads separate from meeting requests.",
    related: "digital-pavilion-solutions",
    source: "https://www.wtm.com/atm/en-gb.html"
  },
  {
    market: "dubai",
    slug: "seamless-dubai-2027",
    title: "Seamless Digital Commerce 2027 Dubai Demo Guide",
    image: "/assets/site-content/touchscreen-kiosk.webp",
    intro: "Plan a checkout demonstration for 25–26 May 2027 at Dubai World Trade Centre. Give merchants a safe way to explore a purchase and return.",
    heading: "Walk a merchant through an interrupted checkout",
    example: "Start with a sample basket and a simulated decline. Let the visitor choose another method and see how the order appears in the merchant dashboard. Then issue a simulated refund and show the updated order history.",
    brief: [
      "Sandbox access and test catalogue",
      "Synthetic customer and transaction records",
      "Approved fallback recording"
    ],
    question: "How do we prevent real transactions during the demo?",
    answer: "Use an isolated sandbox with test credentials and synthetic data. Disable live payment endpoints, label the screen as a demo and reset the sample basket after every session.",
    related: "interactive-kiosks",
    source: "https://www.terrapinn.com/exhibition/seamless-middle-east/venue.stm"
  },
  ...regionalGuides,
]
