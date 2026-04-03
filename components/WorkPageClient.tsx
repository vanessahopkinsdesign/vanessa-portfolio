'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/lib/data'

export default function WorkPageClient({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(projects[0] ?? null)
  const [fading, setFading] = useState(false)

  const handleHover = useCallback((p: Project) => {
    if (p.slug === active?.slug) return
    setFading(true)
    setTimeout(() => { setActive(p); setFading(false) }, 120)
  }, [active])

  if (projects.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-[11px] tracking-widest uppercase opacity-20"
        style={{ height: 'calc(100vh - var(--nav-height))', marginTop: 'var(--nav-height)' }}
      >
        Add your first project to data/projects.ts
      </div>
    )
  }

  return (
    <div className="work-layout" style={{ marginTop: 'var(--nav-height)' }}>

      {/* ── Left: list ─────────────────────────────────── */}
      <div className="project-list-scroll overflow-y-auto border-r border-neutral-200">
        <ul>
          {projects.map((project, i) => {
            const isActive = active?.slug === project.slug
            return (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  onMouseEnter={() => handleHover(project)}
                  className={[
                    'group flex items-baseline gap-5 px-8 py-5 border-b border-neutral-100 transition-colors duration-150',
                    isActive ? 'bg-[#f0eeeb]' : 'hover:bg-[#f4f3f0]',
                  ].join(' ')}
                >
                  <span className="tabular-nums text-[10px] w-6 flex-shrink-0 pt-px opacity-20 group-hover:opacity-30 transition-opacity">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className={[
                      'block text-[13px] leading-snug tracking-tight truncate transition-opacity',
                      isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-100',
                    ].join(' ')}>
                      {project.title}
                    </span>
                    <span className="block text-[10px] tracking-widest uppercase opacity-25 mt-0.5">
                      {project.category}&nbsp;—&nbsp;{project.year}
                    </span>
                  </div>
                  <span className={[
                    'text-[10px] flex-shrink-0 transition-all duration-150',
                    isActive
                      ? 'opacity-35 translate-x-0'
                      : 'opacity-0 -translate-x-1 group-hover:opacity-25 group-hover:translate-x-0',
                  ].join(' ')}>
                    →
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="px-8 py-6 text-[10px] tracking-widest uppercase opacity-18">
          {projects.length} {projects.length === 1 ? 'project' : 'projects'}
        </div>
      </div>

      {/* ── Right: preview ─────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#e8e6e2]">
        {active?.coverImage && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{ opacity: fading ? 0 : 1 }}
          >
            <Image
              key={active.slug}
              src={active.coverImage}
              alt={active.title}
              fill
              className="object-cover"
              priority
              sizes="62vw"
            />
          </div>
        )}

        {active && (
          <div
            className="absolute bottom-8 left-10 transition-opacity duration-200"
            style={{ opacity: fading ? 0 : 1 }}
          >
            <Link href={`/work/${active.slug}`} className="group block">
              <p className="text-[9px] tracking-[0.22em] uppercase text-white/55 mb-1">
                {active.category}&nbsp;—&nbsp;{active.year}
              </p>
              <p className="text-[15px] font-medium text-white tracking-tight group-hover:opacity-60 transition-opacity">
                {active.title}&nbsp;→
              </p>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
