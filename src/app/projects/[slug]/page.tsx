import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ReadTracker from '@/components/ReadTracker'
import { notFound } from 'next/navigation'
import { mdxComponents } from '@/components/how-it-works/mdx-components'
import { readingMinutes } from '@/lib/how-it-works/content'
import { renderMdx } from '@/lib/how-it-works/mdx'
import { getCaseStudies, getCaseStudy } from '@/lib/case-studies'
import { SITE_AUTHOR, SITE_URL } from '@/lib/site'

interface Props {
  params: { slug: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return getCaseStudies().map(({ project }) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const study = getCaseStudy(params.slug)
  if (!study) return {}
  const { project } = study
  const path = `/projects/${project.slug}`
  const title = `${project.name}: case study — ${SITE_AUTHOR}`
  return {
    title,
    description: project.description,
    keywords: project.tags,
    authors: [{ name: SITE_AUTHOR, url: SITE_URL }],
    alternates: { canonical: path },
    openGraph: {
      title,
      description: project.description,
      url: path,
      type: 'article',
      authors: [SITE_AUTHOR],
      tags: project.tags,
      ...(project.image ? { images: [project.image] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description: project.description },
  }
}

const label = 'text-[10px] font-semibold tracking-[0.3em] uppercase text-[#999] dark:text-[#555]'

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy(params.slug)
  if (!study) notFound()

  const { project, body } = study
  const content = await renderMdx(body, mdxComponents)
  const others = getCaseStudies().filter((s) => s.project.slug !== project.slug)

  return (
    <article className="max-w-5xl mx-auto px-6 md:px-12">
      <header className="hiw-measure mx-auto pt-16 pb-12 md:pt-24 md:pb-14">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-[#999] dark:text-[#666]">
          <Link href="/#projects" className="hover:text-[#f97316] transition-colors">
            Projects
          </Link>
          <span aria-hidden className="mx-2">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>

        <p className={`${label} mt-10`}>
          <span className="text-[#f97316]">Case study</span> · {project.period}
        </p>
        <h1 className="mt-5 font-serif text-5xl md:text-7xl font-medium tracking-tight leading-[1.05] text-[#111] dark:text-[#fafafa]">
          {project.name}
        </h1>
        <p className="mt-6 font-serif text-xl md:text-2xl italic leading-snug text-[#555] dark:text-[#a3a3a3]">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#999] dark:text-[#666]">
          <span>{readingMinutes(body)} min read</span>
          {project.links.demo && (
            <a
              href={project.links.demo}
              data-umami-event="project-demo"
              data-umami-event-project={project.slug}
              data-umami-event-location="case-study"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f97316] hover:underline"
            >
              Live demo ↗
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              data-umami-event="project-github"
              data-umami-event-project={project.slug}
              data-umami-event-location="case-study"
              className="hover:text-[#111] dark:hover:text-[#fafafa]">
              GitHub ↗
            </a>
          )}
        </div>
      </header>

      {project.image && (
        <div className="mb-12 md:mb-16 bg-[#f0efeb] dark:bg-[#1c1c1c] border border-[#e8e6e0] dark:border-[#222] rounded-lg overflow-hidden">
          {/* Natural proportions: screenshots differ in shape and shouldn't be cropped here. */}
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            width={1856}
            height={1044}
            priority
            sizes="(min-width: 1024px) 928px, 100vw"
            className="block w-full h-auto"
          />
        </div>
      )}

      <div className="hiw-measure mx-auto">
        {project.metrics && project.metrics.length > 0 && (
          <dl className="grid grid-cols-3 gap-4 py-5 border-y border-[#e8e6e0] dark:border-[#222]">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-[11px] leading-snug text-[#999] dark:text-[#666]">{metric.label}</dt>
                <dd className="font-mono text-2xl font-bold leading-none text-[#111] dark:text-[#fafafa]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="font-mono text-[10px] text-[#555] bg-[#f5f5f0] dark:bg-[#1c1c1c] border border-[#e8e6e0] dark:border-[#2a2a2a] px-2 py-0.5 rounded"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 md:mt-16">
        <div className="hiw-prose mx-auto">{content}</div>
        <ReadTracker event="case-study-read" data={{ project: project.slug }} />
      </div>

      {others.length > 0 && (
        <nav
          aria-label="Other case studies"
          className="mt-20 mb-24 grid grid-cols-1 sm:grid-cols-2 border-t border-[#e8e6e0] dark:border-[#222]"
        >
          {others.map(({ project: other }, i) => (
            <Link
              key={other.slug}
              href={`/projects/${other.slug}`}
              data-umami-event="case-study-open"
              data-umami-event-project={other.slug}
              data-umami-event-from="case-study-next"
              className={`group py-8 ${
                i % 2 === 1
                  ? 'sm:pl-8 sm:text-right sm:border-l border-[#e8e6e0] dark:border-[#222]'
                  : 'sm:pr-8 border-b sm:border-b-0 border-[#e8e6e0] dark:border-[#222]'
              }`}
            >
              <span className={label}>Next case study</span>
              <span className="mt-2 block font-serif text-2xl leading-snug text-[#111] dark:text-[#fafafa] group-hover:text-[#f97316] transition-colors">
                {other.name}
              </span>
              <span className="mt-1 block text-sm text-[#737373]">{other.description}</span>
            </Link>
          ))}
        </nav>
      )}
    </article>
  )
}
