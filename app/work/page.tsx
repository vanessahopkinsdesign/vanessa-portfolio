import type { Metadata } from 'next'
import { getAllProjects } from '@/lib/data'
import WorkPageClient from '@/components/WorkPageClient'

export const metadata: Metadata = { title: 'Work — Vanessa Hopkins' }

export default function WorkPage() {
  const projects = getAllProjects()
  return <WorkPageClient projects={projects} />
}
