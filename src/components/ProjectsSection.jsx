import { motion } from 'framer-motion'
import { SiFlask, SiFramer, SiMongodb, SiPython, SiReact, SiVite } from 'react-icons/si'
import { projectCards } from '../constants/projects.js'

const technologyIcons = {
  React: { Icon: SiReact, color: '#61dafb' },
  Vite: { Icon: SiVite, color: '#646cff' },
  'Framer Motion': { Icon: SiFramer, color: '#0055ff' },
  Python: { Icon: SiPython, color: '#3776ab' },
  Flask: { Icon: SiFlask, color: '#ffffff' },
  MongoDB: { Icon: SiMongodb, color: '#47a248' },
}

function ProjectCard({ project, index, featured = false }) {
  return (
    <motion.article
      className={`project-card${featured ? ' project-card-featured' : ' project-card-compact'}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      {project.link ? (
        <a className="project-card-image-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
          <img
            className={project.imageFit === 'contain' ? 'project-card-image project-image-contain' : 'project-card-image'}
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
          />
        </a>
      ) : (
        <img className="project-card-image" src={project.image} alt={`${project.title} project preview`} loading="lazy" />
      )}

      <div className="project-card-copy">
        <div className="project-card-description">
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {project.technologies?.length > 0 && (
            <div className="project-technologies" aria-label={`Built with ${project.technologies.join(', ')}`}>
              {project.technologies.map((technology) => {
                const technologyInfo = technologyIcons[technology]
                if (!technologyInfo) return null
                const { Icon: TechnologyIcon, color } = technologyInfo
                return <TechnologyIcon className="project-technology-icon" key={technology} title={technology} style={{ color }} aria-label={technology} />
              })}
            </div>
          )}
        </div>
        <div className="project-card-actions">
          <span className="project-counter">{project.number}<i> / {String(projectCards.length).padStart(2, '0')}</i></span>
          {project.repository && <a href={project.repository} target="_blank" rel="noreferrer">SOURCE <span aria-hidden="true">↗</span></a>}
          {project.link && <a href={project.link} target="_blank" rel="noreferrer">{project.id.includes('api') ? 'LIVE API' : 'OPEN PROJECT'} <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </motion.article>
  )
}

function ProjectsSection() {
  const [featuredProject, ...otherProjects] = projectCards

  return (
    <section className="projects-section" id="projects" data-nav-section="Work">
      <motion.div
        className="projects-inner"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="projects-heading">
          <p className="projects-eyebrow"><span>03 / 04</span> — PROJECTS</p>
          <h2>Selected work</h2>
        </header>

        <div className="projects-showcase" aria-label="Selected projects">
          {featuredProject && <ProjectCard project={featuredProject} index={0} featured />}
          <div className="projects-side-stack">
            {otherProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index + 1} />)}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default ProjectsSection
