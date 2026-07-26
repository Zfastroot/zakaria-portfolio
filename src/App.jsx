import { Navbar } from './components/layout/Navbar.jsx'
import { AllProjects } from './pages/AllProjects.jsx'
import { About } from './sections/About.jsx'
import { Contact } from './sections/Contact.jsx'
import { Education } from './sections/Education.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { Hero } from './sections/Hero.jsx'
import { getProjectDetail } from './data/projectDetails.js'
import { getServiceDetail } from './data/services.js'
import { ProjectDetail } from './pages/ProjectDetail.jsx'
import { ServiceDetail } from './pages/ServiceDetail.jsx'
import { useHashRoute } from './hooks/useHashRoute.js'
import { useScrollReveal } from './hooks/useScrollReveal.js'
import { Projects } from './sections/Projects.jsx'
import { Services } from './sections/Services.jsx'
import { Skills } from './sections/Skills.jsx'

function App() {
  const hashRoute = useHashRoute()
  const projectSlug = hashRoute.startsWith('#/projects/') ? hashRoute.replace('#/projects/', '') : ''
  const serviceSlug = hashRoute.startsWith('#/services/') ? hashRoute.replace('#/services/', '') : ''
  const selectedProject = getProjectDetail(projectSlug)
  const selectedService = getServiceDetail(serviceSlug)
  const showAllProjects = hashRoute === '#/projects'

  useScrollReveal(hashRoute)

  return (
    <>
      <Navbar />
      {showAllProjects ? (
        <AllProjects />
      ) : selectedProject ? (
        <ProjectDetail project={selectedProject} />
      ) : selectedService ? (
        <ServiceDetail service={selectedService} />
      ) : (
        <main id="main-content">
          <Hero />
          <About />
          <Services />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  )
}

export default App
