import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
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

function ProjectCard({ project, index, featured = false, onFeature }) {
  return (
    <motion.article
      className={`project-card${featured ? ' project-card-featured' : ' project-card-compact'}`}
      layout
      initial={featured ? { opacity: 0, x: 28, scale: 0.97 } : { opacity: 0, y: 18 }}
      animate={featured ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
      exit={featured ? { opacity: 0, x: -24, scale: 0.98 } : { opacity: 0, scale: 0.96 }}
      whileInView={!featured ? { opacity: 1, y: 0 } : undefined}
      whileHover={{ scale: 1.012 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }, duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      {project.link ? (
        <a className="project-card-image-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
          <img
            className={project.imageFit === 'contain' ? 'project-card-image project-image-contain project-image-hng' : 'project-card-image'}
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
          {!featured && <button className="project-card-select" type="button" onClick={() => onFeature(project.id)}>FEATURE <span aria-hidden="true">↗</span></button>}
        </div>
      </div>
    </motion.article>
  )
}

function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { amount: 0.2 })
  const featuredProject = projectCards[activeIndex]
  const otherProjects = projectCards.filter((_, index) => index !== activeIndex)

  useEffect(() => {
    if (!isPlaying || !isInView || projectCards.length < 2) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % projectCards.length)
    }, 5500)

    return () => window.clearInterval(timer)
  }, [isPlaying, isInView])

  const featureProject = (projectId) => {
    const nextIndex = projectCards.findIndex(({ id }) => id === projectId)
    if (nextIndex >= 0) setActiveIndex(nextIndex)
  }

  return (
    <section className="projects-section" id="projects" data-nav-section="Work" ref={sectionRef}>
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
          <button className="project-autoplay-toggle" type="button" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Pause project rotation' : 'Resume project rotation'}>
            {isPlaying ? 'PAUSE ROTATION' : 'PLAY ROTATION'}
          </button>
        </header>

        <div className="projects-showcase" aria-label="Selected projects">
          <AnimatePresence mode="wait" initial={false}>
            {featuredProject && (
              <ProjectCard
                key={featuredProject.id}
                project={featuredProject}
                index={0}
                featured
              />
            )}
          </AnimatePresence>
          <div className="projects-side-stack">
            <AnimatePresence initial={false}>
              {otherProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index + 1} onFeature={featureProject} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default ProjectsSection
