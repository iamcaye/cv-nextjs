import Image from 'next/image'
import Link from 'next/link'
import { Project } from '@/lib/data'

interface Props {
  project: Project
  reverse?: boolean
}

export default function ProjectCard({ project, reverse = false }: Props) {
  return (
    <article className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.name} case study`}
        data-umami-event="case-study-open"
        data-umami-event-project={project.slug}
        data-umami-event-from="card-image"
        tabIndex={-1}
        className={`group relative block aspect-[16/9] bg-[#f0efeb] dark:bg-[#1c1c1c] border border-[#e8e6e0] dark:border-[#222] rounded-lg overflow-hidden hover:border-[#f97316] dark:hover:border-[#f97316] transition-colors ${
          reverse ? 'md:order-last' : ''
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-[#ccc] dark:text-[#2a2a2a] tracking-widest uppercase">
            screenshot
          </span>
        )}
      </Link>

      <div className="flex flex-col">
        <h3 className="text-xl font-bold text-[#111] dark:text-[#fafafa] mb-2">
          {project.name}
        </h3>
        <p className="text-sm text-[#737373] leading-relaxed mb-5">{project.description}</p>

        {project.metrics && project.metrics.length > 0 && (
          <dl className="grid grid-cols-3 gap-4 mb-5 py-4 border-y border-[#e8e6e0] dark:border-[#222]">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-[11px] leading-snug text-[#999] dark:text-[#666]">
                  {metric.label}
                </dt>
                <dd className="font-mono text-xl font-bold leading-none text-[#111] dark:text-[#fafafa]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="space-y-2 mb-6">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 text-[13px] leading-relaxed text-[#555] dark:text-[#a3a3a3]"
            >
              <span aria-hidden className="text-[#f97316] shrink-0">
                →
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-[#555] dark:text-[#555] bg-[#f5f5f0] dark:bg-[#1c1c1c] border border-[#e8e6e0] dark:border-[#2a2a2a] px-2 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 items-center">
          <Link
            href={`/projects/${project.slug}`}
            data-umami-event="case-study-open"
            data-umami-event-project={project.slug}
            data-umami-event-from="card-link"
            className="text-xs font-semibold text-[#111] dark:text-[#fafafa] hover:text-[#f97316] dark:hover:text-[#f97316] transition-colors"
          >
            Read the case study →
          </Link>
          {project.links.demo && (
            <a
              href={project.links.demo}
              data-umami-event="project-demo"
              data-umami-event-project={project.slug}
              data-umami-event-location="card"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#f97316] hover:underline"
            >
              Live demo ↗
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              data-umami-event="project-github"
              data-umami-event-project={project.slug}
              data-umami-event-location="card"
              className="text-xs text-[#999] dark:text-[#555] hover:text-[#111] dark:hover:text-[#a3a3a3] transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
