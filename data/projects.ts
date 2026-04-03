export interface ProjectImage {
  src: string       // e.g. /images/studio-branding/01.jpg
  alt?: string
  caption?: string
}

export interface Credit {
  role: string
  name: string
}

export interface Project {
  slug: string
  title: string
  category: string
  year: number
  order?: number        // lower = appears first in the list
  description: string[] // each string is one paragraph
  credits: Credit[]
  coverImage: string    // path in /public, e.g. /images/studio-branding/cover.jpg
  images: ProjectImage[]
  link?: string         // optional external URL
}

// ─────────────────────────────────────────────────────────────────
// ADD YOUR PROJECTS HERE
// Images go in /public/images/<project-slug>/
// ─────────────────────────────────────────────────────────────────

const projects: Project[] = [
  {
    slug: 'studio-branding',
    title: 'Studio Branding',
    category: 'Identity',
    year: 2024,
    order: 1,
    description: [
      'A full visual identity for an independent architecture studio in Los Angeles. The system spans wordmark, typography, colour, stationery, and digital templates.',
      'The brief called for something rigorous but warm — referencing the precision of technical drawing without feeling cold.',
    ],
    credits: [
      { role: 'Design', name: 'Vanessa Hopkins' },
      { role: 'Photography', name: 'Claire Leroy' },
      { role: 'Client', name: 'Atelier West' },
    ],
    coverImage: '/images/studio-branding/cover.jpg',
    images: [
      { src: '/images/studio-branding/01.jpg', alt: 'Stationery system' },
      { src: '/images/studio-branding/02.jpg', alt: 'Wordmark detail' },
      { src: '/images/studio-branding/03.jpg', alt: 'Business cards' },
    ],
  },
  {
    slug: 'annual-report',
    title: 'Annual Report',
    category: 'Editorial',
    year: 2023,
    order: 2,
    description: [
      'A 120-page annual report for a public arts foundation. Designed to feel more like an art book than a corporate document — loose grid, generous margins, essay typography.',
    ],
    credits: [
      { role: 'Design', name: 'Vanessa Hopkins' },
      { role: 'Copy', name: 'Maria Santos' },
      { role: 'Print', name: 'Offset Press, NYC' },
    ],
    coverImage: '/images/annual-report/cover.jpg',
    images: [
      { src: '/images/annual-report/01.jpg' },
      { src: '/images/annual-report/02.jpg' },
    ],
  },
  {
    slug: 'typeface-specimen',
    title: 'Typeface Specimen',
    category: 'Print',
    year: 2023,
    order: 3,
    description: [
      'A printed specimen booklet for an independent type foundry launching their first retail release. 48 pages, saddle-stitched, printed in two colours.',
    ],
    credits: [
      { role: 'Design', name: 'Vanessa Hopkins' },
      { role: 'Type', name: 'Foundry Sans (Kern & Co.)' },
    ],
    coverImage: '/images/typeface-specimen/cover.jpg',
    images: [
      { src: '/images/typeface-specimen/01.jpg' },
      { src: '/images/typeface-specimen/02.jpg' },
    ],
  },
]

// Sort by `order` (ascending), then by `year` (descending) as fallback
export default projects.sort((a, b) => {
  const oa = a.order ?? 9999
  const ob = b.order ?? 9999
  if (oa !== ob) return oa - ob
  return b.year - a.year
})
