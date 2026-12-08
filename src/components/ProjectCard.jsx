import { FiArrowUpRight } from 'react-icons/fi'
import { SiFlask, SiFramer, SiMongodb, SiPython, SiReact, SiVite } from 'react-icons/si'

const technologyIcons = {
  React: { Icon: SiReact, color: '#61dafb' },
  Vite: { Icon: SiVite, color: '#646cff' },
  'Framer Motion': { Icon: SiFramer, color: '#0055ff' },
  Python: { Icon: SiPython, color: '#3776ab' },
  Flask: { Icon: SiFlask, color: '#ffffff' },
  MongoDB: { Icon: SiMongodb, color: '#47a248' },
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <header className="project-card-header">
        <span className="project-card-number">{project.number}</span>
        <div className="project-card-heading-copy">
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3>
        </div>
      </header>

      <div className="project-card-media">
        <div className="project-card-image-wrap">
          <img className="project-card-image" src={project.image} alt={`${project.title} preview`} loading="lazy" />
        </div>
        {project.link && (
          <a className="project-card-open" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open live ${project.title}`}>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>

      <footer className="project-card-footer">
        <div className="project-technologies" aria-label={`Built with ${project.technologies.join(', ')}`}>
          {project.technologies.map((technology) => {
            const technologyInfo = technologyIcons[technology]
            if (!technologyInfo) return null
            const { Icon: TechnologyIcon, color } = technologyInfo
            return <TechnologyIcon key={technology} title={technology} aria-label={technology} style={{ color }} />
          })}
        </div>
        {project.repository && (
          <a className="project-card-source" href={project.repository} target="_blank" rel="noreferrer">
            SOURCE <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </footer>
    </article>
  )
}

export default ProjectCard
