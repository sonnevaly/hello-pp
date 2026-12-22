/** Text in several languages, keyed by language code. English is the fallback. */
export type Localized<T = string> = { en: T } & Partial<Record<string, T>>

export interface Photo {
  src: string
  /** Widths available, smallest first. The last is `src`; the others are `name-800.webp` and so on. */
  widths?: number[]
  alt: Localized
  /** Part to keep when the photo is cropped, as CSS object-position. Default: near the top. */
  position?: string
  /** Needed for photos by other people; listed on /credits. */
  credit?: { title: string; by: string; url: string; license: string; licenseUrl?: string }
}

export interface Highlight { title: Localized; text: Localized; url: Localized }

export interface Landmark {
  slug: string
  order: number
  /** True for extra places: listed under "More places" on /landmarks, but not a must-visit stop on the route. */
  offRoute?: boolean
  /** Set to true once the history and tips are confirmed; hides the draft note. */
  checked: boolean
  name: Localized
  image: Photo
  /** Small square drawing for the route map on the home page. */
  drawing?: string
  audio?: Partial<Record<string, string>>
  /** Short facts at the top of the page. `closed` is a midday break; `feeShort` fits the road map. */
  facts: { hours: Localized; closed?: Localized; fee: Localized; feeShort?: Localized; time: Localized; dress?: Localized }
  /** Optional warning, such as a midday closure. */
  notice?: Localized
  history: Localized<string[]>
  /** Optional panel for something special here, such as a weekly event. */
  highlight?: Highlight
  etiquette: Localized<string[]>
  nearby: { name: Localized; image?: Photo; type: Localized; note: Localized; walkMinutes?: number; mapsUrl: string }[]
  mapsDestination: string
  next: string
  /** Estimated minutes on foot to the next landmark. */
  nextWalkMinutes?: number
  /** Optional advice shown with the next landmark. */
  nextNote?: Localized
}

// The file name is the slug: content/landmarks/wat-phnom.json -> /landmark/wat-phnom
const files = import.meta.glob<Omit<Landmark, 'slug'>>('../content/landmarks/*.json', {
  eager: true,
  import: 'default',
})

const landmarks: Landmark[] = Object.entries(files)
  .map(([path, data]) => ({ ...data, slug: path.split('/').pop()!.replace('.json', '') }))
  .sort((a, b) => a.order - b.order)

/** Stops on the walking route, in order. */
const route = landmarks.filter((l) => !l.offRoute)

export function useLandmarks() {
  return {
    landmarks,
    route,
    findLandmark: (slug: string) => landmarks.find((l) => l.slug === slug),
  }
}
