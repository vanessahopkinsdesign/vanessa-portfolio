export interface EtcImage {
  src: string
  alt?: string
  caption?: string
}

export interface EtcPost {
  slug: string
  title: string
  category: string
  year: number
  description: string[]
  coverImage: string
  images: EtcImage[]
  link?: string // if set, clicking the card opens this URL instead of a detail page
}

// ─────────────────────────────────────────────────────────────────
// ADD YOUR ETC. POSTS HERE
// ─────────────────────────────────────────────────────────────────

const etcPosts: EtcPost[] = [
  {
    slug: 'poster-series',
    title: 'Poster Series',
    category: 'Personal',
    year: 2024,
    description: [
      'A self-initiated series of typographic posters exploring rhythm and negative space. Printed in a small edition of 25.',
    ],
    coverImage: '/images/etc/poster-series/cover.jpg',
    images: [
      { src: '/images/etc/poster-series/01.jpg' },
      { src: '/images/etc/poster-series/02.jpg' },
    ],
  },
  {
    slug: 'zine-collab',
    title: 'Zine Collaboration',
    category: 'Collab',
    year: 2023,
    description: [
      'A co-authored zine with photographer Mei Lin. 16 pages, risograph, edition of 50.',
    ],
    coverImage: '/images/etc/zine-collab/cover.jpg',
    images: [],
    link: 'https://example.com', // swap for a real link, or remove this line
  },
]

export default etcPosts
