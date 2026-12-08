import { FiArrowUpRight } from 'react-icons/fi'
import { projectCards } from '../constants/projects.js'
import ProjectCard from './ProjectCard.jsx'

function ProjectsSection() {
  return (
    <section className="projects-section" id="projects" data-nav-section="Work">
      <div className="projects-inner">
        <header className="projects-heading">
          <p className="projects-eyebrow"><span>03 / 04</span> — PROJECTS</p>
          <h2>Code in Action</h2>
          <p className="projects-intro">A few things I’ve built across APIs, data, and full-stack web experiences.</p>
        </header>

        <div className="projects-grid" aria-label="Code in Action projects">
          {projectCards.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>

        <a className="projects-see-all" href="/?page=projects">
          See all <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default ProjectsSection
