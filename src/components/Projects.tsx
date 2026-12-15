import { projects } from '@/lib/data'
import ProjectCard from './ProjectCard'
import SectionHeader from './SectionHeader'
import MotionSection from './MotionSection'

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 max-w-5xl mx-auto border-t border-[#e8e6e0] dark:border-[#1a1a1a]"
    >
      <MotionSection>
        <SectionHeader label="01 · Selected Projects" title="Things I've built" />
      </MotionSection>
      <div className="flex flex-col gap-20 md:gap-24">
        {projects.map((project, i) => (
          <MotionSection key={project.name}>
            <ProjectCard project={project} reverse={i % 2 === 1} />
          </MotionSection>
        ))}
      </div>
    </section>
  )
}
