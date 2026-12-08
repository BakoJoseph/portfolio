import { FiArrowLeft } from 'react-icons/fi'
import { projectCards } from '../constants/projects.js'
import ProjectCard from './ProjectCard.jsx'

function AllProjectsPage() {
  return (
    <main className="page-shell all-projects-page">
      <div className="all-projects-inner">
        <a className="all-projects-back" href="/#projects">
          <FiArrowLeft aria-hidden="true" /> Back to portfolio
        </a>
        <header className="all-projects-heading">
          <p className="projects-eyebrow"><span>PROJECT ARCHIVE</span> — 04 PROJECTS</p>
          <h1>All projects</h1>
          <p>Explore the APIs, experiments, and web experiences I’ve built.</p>
        </header>
        <div className="all-projects-grid" aria-label="All projects">
          {projectCards.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </main>
  )
}

export default AllProjectsPage
