import Image from 'next/image'
import Link from 'next/link'

type Exhibit = {
  file: string
  description: string
  title: string
  note: string
  link: string
  label: string
  photo?: [number, number]
}

const examples: Record<string, Exhibit> = {
  'state-pavilion-planning': {
    file: 'detail', photo: [1200, 900],
    description: 'Pavilion under construction with a raised walkway, patterned railings and an illustrated entrance.',
    title: 'Walk the route before fitting the screens',
    note: 'A railing changes what a visitor can see from the aisle. Check the first sightline from the entrance, then stand where a queue will form and make sure the next exhibit stays visible.',
    link: '/resources/stall-design-brief', label: 'Prepare a stall design brief',
  },
  'government-exhibitions': {
    file: 'mural', photo: [998, 1100],
    description: 'A decorated camel silhouette frames a desert scene, a palace and rows of solar panels.',
    title: 'Connect the landscape to the exhibit',
    note: 'The artwork pairs a desert procession with a solar array. A visitor approaching from the aisle can spot both themes before stopping to read a panel. Carry the same visual cues into the first screen.',
    link: '/event-solutions/state-pavilion-planning', label: 'Plan a state pavilion',
  },
  'interactive-exhibition-displays': {
    file: 'kathputli',
    description: 'Two digital puppets move on a screen framed by painted curtains beneath the Digital Kathputli sign.',
    title: 'A puppet theatre inside a display',
    note: 'The painted stage tells visitors where to look. The puppets move within that frame, so someone walking past can follow the scene even in a noisy hall.',
    link: '/event-solutions/interactive-exhibition-solutions', label: 'Explore interactive exhibits',
  },
  'interactive-exhibition-solutions': {
    file: 'wind',
    description: 'The camera looks up at a model wind turbine above a pavilion display.',
    title: 'Make the exhibit visible from the aisle',
    note: 'The outline of a rotor makes the energy theme visible from across the aisle. For a working model, test visibility from both approaches and keep moving parts clear of the visitor route.',
    link: '/resources/exhibition-checklist', label: 'Check the exhibition setup',
  },
  'push-and-learn-display': {
    file: 'information',
    description: 'A visitor presses a large round button below a vertical information screen in a patterned surround.',
    title: 'One button below the screen',
    note: 'Here the control sits below the panel, so a hand never covers the text. When testing a similar station, ask a first-time visitor to try it without instructions and watch where they reach.',
    link: '/event-solutions/government-exhibitions', label: 'Explore public information exhibits',
  },
}

export function PavilionExample({ slug, showCaseStudyLink = true }: { slug: string; showCaseStudyLink?: boolean }) {
  const item = Object.hasOwn(examples, slug) ? examples[slug] : undefined
  if (!item) return null
  const base = '/assets/pavilion/' + item.file
  return (
    <figure className="mx-auto my-12 grid w-full max-w-5xl items-center gap-6 rounded-3xl border border-current/20 p-5 sm:p-8 md:grid-cols-2">
      {item.photo ? (
        <Image src={base + '.webp'} alt={item.description} width={item.photo[0]} height={item.photo[1]}
          sizes="(max-width: 767px) 85vw, 480px" className="h-auto w-full rounded-2xl" />
      ) : (
        <video controls playsInline muted preload="none" width={432} height={768}
          poster={base + '.webp'} aria-label={item.description}
          className="mx-auto aspect-[9/16] h-auto w-full max-w-[min(17rem,37svh)] rounded-2xl bg-black">
          <source src={base + '.mp4'} type="video/mp4" />
          <a href={base + '.mp4'}>Open the silent exhibit clip</a>
        </video>
      )}
      <figcaption className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-widest">Pavilion {item.photo ? 'photograph' : 'film · no audio'}</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">{item.title}</h2>
        {!item.photo && <p className="mt-3 text-sm leading-relaxed">{item.description}</p>}
        <p className="mt-4 leading-relaxed">{item.note}</p>
        <Link className="mt-4 inline-block py-2 font-semibold underline underline-offset-4" href={item.link}>{item.label}</Link>
        {showCaseStudyLink && <Link className="mt-2 block py-2 font-semibold underline underline-offset-4" href="/digital-experiences/interactive-pavilion-exhibits">See the illustrated pavilion showcase</Link>}
      </figcaption>
    </figure>
  )
}
