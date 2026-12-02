import { PendingState } from '../components/PendingState'
import { SectionHeading } from '../components/SectionHeading'
import { pendingContent } from '../data/portfolio'
import styles from './AboutSection.module.css'

export function AboutSection() {
  return (
    <section
      className="content-section page-wrap"
      id="sobre"
      aria-labelledby="about-title"
    >
      <SectionHeading id="about-title" title="Sobre" />
      <div className={styles.content}>
        <p>
          Sou estudante de Ciência da Computação, com interesse em desenvolver
          software, prestar suporte técnico e aplicar ferramentas digitais a
          problemas práticos.
        </p>
        <div className={styles.focus}>
          <h3>Perfil profissional</h3>
          <PendingState label="Por confirmar">
            {pendingContent.profile}
          </PendingState>
        </div>
      </div>
    </section>
  )
}
