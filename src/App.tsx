import { ArrowUp } from 'lucide-react'
import { SiteHeader } from './components/SiteHeader'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import { Hero } from './sections/Hero'
import { JourneySection } from './sections/JourneySection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import styles from './App.module.css'
import { profile } from './data/portfolio'

export default function App() {
  return (
    <div className={styles.site}>
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <JourneySection />
        <ContactSection />
      </main>
      <footer className={styles.footer}>
        <div className="page-wrap">
          <a href="#inicio" className={styles.backToTop}>
            Voltar ao início <ArrowUp aria-hidden="true" size={16} />
          </a>
          <p>
            © {new Date().getFullYear()} {profile.name}
            <span>{profile.role}</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
