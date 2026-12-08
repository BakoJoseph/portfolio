import Navigation from './components/Navigation.jsx'
import Hero from './components/Hero.jsx'
import IntroOverlay from './components/IntroOverlay.jsx'
import TechStackSection from './components/TechStackSection.jsx'
import ProjectsSection from './components/ProjectsSection.jsx'
import AboutSection from './components/AboutSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import AllProjectsPage from './components/AllProjectsPage.jsx'

function App() {
  const isAllProjectsPage = new URLSearchParams(window.location.search).get('page') === 'projects'

  if (isAllProjectsPage) return <AllProjectsPage />

  return (
    <main className="page-shell">
      <IntroOverlay />
      <Navigation />
      <Hero />
      <TechStackSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </main>
  )
}

export default App
