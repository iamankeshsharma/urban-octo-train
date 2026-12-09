import NavigationBar from './components/NavigationBar'
import HeroSection from './components/HeroSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectSection from './components/ProjectSection'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import FooterNote from './components/FooterNote'
import { navLinks, experiences, projects, socialLinks } from './constants'

function App() {
  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col items-center bg-neutral-900 p-4 text-white">
      <NavigationBar
        links={navLinks}
        className="fixed left-0 right-0 top-0 z-50 bg-neutral-900 lg:opacity-70"
      />

      <main className="w-full">
        <HeroSection id="home" />
        <ExperienceSection data={experiences} id="experience" />
        <ProjectSection data={projects} id="projects" />
        <ContactUs id="contact" className="h-full" />
      </main>

      <Footer data={socialLinks} />
      <FooterNote />
    </div>
  )
}

export default App
