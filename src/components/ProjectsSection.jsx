import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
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

function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = projectCards[activeIndex]
  const sideProjects = [
    projectCards[(activeIndex + 1) % projectCards.length],
    projectCards[(activeIndex + 2) % projectCards.length],
  ]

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

        <div className="project-gallery" aria-label="Selected projects">
          <AnimatePresence mode="wait">
            <motion.article
              className="project-feature"
              key={activeProject.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              tabIndex={activeProject.link ? undefined : 0}
            >
              {activeProject.link ? (
                <a
                  className="project-image-link"
                  href={activeProject.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${activeProject.title} project`}
                >
                  <img className={activeProject.imageFit === 'contain' ? 'project-image-contain' : undefined} src={activeProject.image} alt="" loading="lazy" />
                </a>
              ) : (
                <img className={activeProject.imageFit === 'contain' ? 'project-image-contain' : undefined} src={activeProject.image} alt="" loading="lazy" />
              )}
              <div className="project-feature-copy">
                <span className="project-category">{activeProject.category}</span>
                <div className="project-feature-title-row">
                  <div>
                    <h3>{activeProject.title}</h3>
                    <p>{activeProject.description}</p>
                    {activeProject.technologies?.length > 0 && (
                      <div className="project-technologies" aria-label={`Built with ${activeProject.technologies.join(', ')}`}>
                        {activeProject.technologies.map((technology) => {
                          const technologyInfo = technologyIcons[technology]
                          if (!technologyInfo) return null
                          const { Icon: TechnologyIcon, color } = technologyInfo
                          return (
                            <span className="project-technology" key={technology} title={technology} aria-label={technology}>
                              <TechnologyIcon style={{ color }} aria-hidden="true" />
                            </span>
                          )
                        })}
                      </div>
                    )}
                    {(activeProject.repository || activeProject.link) && (
                      <div className="project-card-links">
                        {activeProject.repository && (
                          <a href={activeProject.repository} target="_blank" rel="noreferrer" aria-label={`${activeProject.title} source repository`}>
                            SOURCE <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {activeProject.link && (
                          <a href={activeProject.link} target="_blank" rel="noreferrer" aria-label={`Open ${activeProject.title} live project`}>
                            {activeProject.id.endsWith('-api') ? 'LIVE API' : 'OPEN PROJECT'} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="project-counter">{activeProject.number}<i> / {String(projectCards.length).padStart(2, '0')}</i></span>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="project-thumbnails">
            {sideProjects.map((project, index) => (
              <motion.button
                className="project-thumbnail"
                key={project.id}
                type="button"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                whileHover={{ scale: 1.025 }}
                onClick={() => setActiveIndex(projectCards.findIndex(({ id }) => id === project.id))}
                aria-label={`Feature ${project.title}: ${project.category}`}
              >
                <img className={project.imageFit === 'contain' ? 'project-image-contain' : undefined} src={project.image} alt="" loading="lazy" />
                <span className="project-thumbnail-copy">
                  <i>{project.number}</i>
                  <strong>{project.title}</strong>
                  <small>{project.category}</small>
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default ProjectsSection
