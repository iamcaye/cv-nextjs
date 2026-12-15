import fs from 'node:fs'
import path from 'node:path'
import { projects, type Project } from './data'

export const CASE_STUDIES_DIR = path.join(process.cwd(), 'content', 'projects')

export interface CaseStudy {
  project: Project
  body: string
}

// Project metadata (name, metrics, tags, links) comes from data.ts; the MDX file
// only holds the long-form text, so the card and the case study never disagree.
export function getCaseStudy(slug: string): CaseStudy | undefined {
  const project = projects.find((p) => p.slug === slug)
  if (!project) return undefined
  const file = path.join(CASE_STUDIES_DIR, `${slug}.mdx`)
  if (!fs.existsSync(file)) return undefined
  return { project, body: fs.readFileSync(file, 'utf8') }
}

export function getCaseStudies(): CaseStudy[] {
  return projects.flatMap((p) => {
    const study = getCaseStudy(p.slug)
    return study ? [study] : []
  })
}
