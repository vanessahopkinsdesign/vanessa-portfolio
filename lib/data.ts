/**
 * Data access helpers — replaces Sanity queries.
 * All content lives in /data/*.ts
 */
import projects, { type Project } from '@/data/projects'
import etcPosts, { type EtcPost } from '@/data/etcPosts'
import about from '@/data/about'

export type { Project, EtcPost }
export { about }

// ── Projects ──────────────────────────────────────────────────────

export function getAllProjects(): Project[] {
  return projects
}

export function getProjectBySlug(slug: string): Project | null {
  return projects.find((p) => p.slug === slug) ?? null
}

export function getAdjacentProjects(slug: string) {
  const idx = projects.findIndex((p) => p.slug === slug)
  return {
    prev: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  }
}

// ── Etc ───────────────────────────────────────────────────────────

export function getAllEtcPosts(): EtcPost[] {
  return etcPosts
}

export function getEtcPostBySlug(slug: string): EtcPost | null {
  return etcPosts.find((p) => p.slug === slug) ?? null
}
