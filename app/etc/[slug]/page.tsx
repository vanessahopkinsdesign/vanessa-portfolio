import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { getAllEtcPosts, getEtcPostBySlug } from '@/lib/data'

interface PageProps { params: { slug: string } }

export function generateStaticParams() {
  return getAllEtcPosts().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const p = getEtcPostBySlug(params.slug)
  return p ? { title: `${p.title} — Vanessa Hopkins` } : {}
}

export default function EtcPostPage({ params }: PageProps) {
  const post = getEtcPostBySlug(params.slug)
  if (!post) notFound()

  return (
    <article className="pt-[var(--nav-height)] pb-32 page-enter">
      {post.coverImage && (
        <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority sizes="100vw" />
        </div>
      )}

      <div className="px-8 md:px-16 mt-14 mb-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase opacity-30 mb-3">
            {post.category}{post.year ? ` — ${post.year}` : ''}
          </p>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight">{post.title}</h1>
          {post.link && (
            <a href={post.link} target="_blank" rel="noopener noreferrer"
              className="inline-block mt-5 text-[11px] tracking-[0.15em] uppercase border border-current px-4 py-2 hover:bg-[#0a0a0a] hover:text-[#f8f7f5] transition-colors">
              View ↗
            </a>
          )}
        </div>
        {post.description.length > 0 && (
          <div className="text-[13px] leading-relaxed opacity-65 space-y-4">
            {post.description.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
      </div>

      {post.images.length > 0 && (
        <div className="space-y-3 px-8 md:px-16">
          {post.images.map((img, i) => (
            <figure key={i}>
              <div className="relative w-full bg-[#e8e6e2]" style={{ aspectRatio: '3/2' }}>
                <Image src={img.src} alt={img.alt ?? post.title} fill className="object-cover"
                  sizes="(max-width: 768px) 100vw, calc(100vw - 8rem)" />
              </div>
              {img.caption && <figcaption className="mt-2 text-[10px] opacity-30">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <div className="px-8 md:px-16 mt-20 pt-10 border-t border-neutral-200">
        <Link href="/etc" className="text-[10px] tracking-[0.18em] uppercase opacity-25 hover:opacity-80 transition-opacity">
          ← Back to Etc.
        </Link>
      </div>
    </article>
  )
}
