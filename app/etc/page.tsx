import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getAllEtcPosts } from '@/lib/data'

export const metadata: Metadata = { title: 'Etc. — Vanessa Hopkins' }

export default function EtcPage() {
  const posts = getAllEtcPosts()

  return (
    <div className="pt-[var(--nav-height)] min-h-screen px-8 md:px-16 pb-32 page-enter">
      <div className="py-14">
        <h1 className="text-[10px] tracking-[0.2em] uppercase opacity-30 mb-14">
          Etc. — Side projects &amp; experiments
        </h1>

        {posts.length === 0 ? (
          <p className="text-[11px] tracking-widest uppercase opacity-20 mt-32 text-center">
            Add posts to data/etcPosts.ts
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {posts.map((post) => {
              const isExternal = !!post.link
              const href = isExternal ? post.link! : `/etc/${post.slug}`
              return (
                <article key={post.slug}>
                  <Link
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group block"
                  >
                    <div
                      className="relative overflow-hidden bg-[#e8e6e2] mb-5"
                      style={{ aspectRatio: '4/3' }}
                    >
                      {post.coverImage ? (
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-[10px] tracking-widest uppercase opacity-20">
                          No image
                        </div>
                      )}
                      {isExternal && (
                        <div className="absolute top-3 right-3 w-6 h-6 bg-[#f8f7f5]/90 flex items-center justify-center text-[11px]">
                          ↗
                        </div>
                      )}
                    </div>
                    <h2 className="text-[14px] font-medium tracking-tight leading-snug mb-1 group-hover:opacity-40 transition-opacity">
                      {post.title}
                    </h2>
                    <p className="text-[10px] tracking-widest uppercase opacity-30">
                      {post.category}{post.year ? ` — ${post.year}` : ''}
                    </p>
                  </Link>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
