import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { getAllProjects, getProjectBySlug, getAdjacentProjects } from '@/lib/data'

interface PageProps { params: { slug: string } }

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const p = getProjectBySlug(params.slug)
  if (!p) return {}
  return { title: `${p.title} — Vanessa Hopkins` }
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()

  const { prev, next } = getAdjacentProjects(params.slug)

  return (
    <article className="pt-[var(--nav-height)] pb-32 page-enter">

      {/* Cover image */}
      {project.coverImage && (
        <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      )}

      {/* Header */}
      <div className="px-8 md:px-16 mt-14 mb-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase opacity-30 mb-3">
            {project.category}&nbsp;—&nbsp;{project.year}
          </p>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight leading-tight">
            {project.title}
          </h1>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 text-[11px] tracking-[0.15em] uppercase border border-current px-4 py-2 hover:bg-[#0a0a0a] hover:text-[#f8f7f5] transition-colors"
            >
              View project&nbsp;→
            </a>
          )}
        </div>

        {/* Description */}
        {project.description.length > 0 && (
          <div className="text-[13px] leading-relaxed opacity-65 max-w-prose space-y-4">
            {project.description.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}
      </div>

      {/* Image gallery */}
      {project.images.length > 0 && (
        <div className="space-y-3 px-8 md:px-16">
          {project.images.map((img, i) => (
            <figure key={i}>
              <div className="relative w-full bg-[#e8e6e2]" style={{ aspectRatio: '3/2' }}>
                <Image
                  src={img.src}
                  alt={img.alt ?? `${project.title} — ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, calc(100vw - 8rem)"
                />
              </div>
              {img.caption && (
                <figcaption className="mt-2 text-[10px] tracking-wide opacity-30">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {/* Credits */}
      {project.credits.length > 0 && (
        <div className="px-8 md:px-16 mt-20 pt-10 border-t border-neutral-200">
          <p className="text-[10px] tracking-[0.2em] uppercase opacity-30 mb-6">Credits</p>
          <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-5">
            {project.credits.map((c, i) => (
              <div key={i}>
                <dt className="text-[10px] tracking-widest uppercase opacity-30 mb-0.5">{c.role}</dt>
                <dd className="text-[13px]">{c.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Prev / Next */}
      <div className="px-8 md:px-16 mt-20 pt-10 border-t border-neutral-200 flex justify-between items-center">
        {prev ? (
          <Link href={`/work/${prev.slug}`} className="group flex flex-col gap-1">
            <span className="text-[10px] tracking-widest uppercase opacity-30">Previous</span>
            <span className="text-[13px] group-hover:opacity-40 transition-opacity">← {prev.title}</span>
          </Link>
        ) : <div />}

        <Link href="/work" className="text-[10px] tracking-[0.18em] uppercase opacity-25 hover:opacity-80 transition-opacity">
          All work
        </Link>

        {next ? (
          <Link href={`/work/${next.slug}`} className="group flex flex-col items-end gap-1">
            <span className="text-[10px] tracking-widest uppercase opacity-30">Next</span>
            <span className="text-[13px] group-hover:opacity-40 transition-opacity">{next.title} →</span>
          </Link>
        ) : <div />}
      </div>
    </article>
  )
}
