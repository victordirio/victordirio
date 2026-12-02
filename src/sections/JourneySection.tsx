import { PendingState } from '../components/PendingState'
import { SectionHeading } from '../components/SectionHeading'
import { education, experience, pendingContent } from '../data/portfolio'
import styles from './JourneySection.module.css'

export function JourneySection() {
  return (
    <section
      className="content-section page-wrap"
      id="percurso"
      aria-labelledby="journey-title"
    >
      <SectionHeading
        id="journey-title"
        title="Percurso"
        description="Experiência profissional e formação confirmadas no currículo."
      />
      <div className={styles.columns}>
        <div>
          <h3>Experiência prática</h3>
          {experience.length > 0 ? (
            <ol>
              {experience.map((entry) => (
                <li key={`${entry.title}-${entry.period ?? ''}`}>
                  <strong>{entry.title}</strong>
                  {entry.organisation && <span>{entry.organisation}</span>}
                  {entry.period && <span>{entry.period}</span>}
                  <p>{entry.description}</p>
                </li>
              ))}
            </ol>
          ) : (
            <PendingState label="A confirmar">
              {pendingContent.experience}
            </PendingState>
          )}
        </div>
        <div>
          <h3>Formação e aprendizagem</h3>
          {education.length > 0 ? (
            <ol>
              {education.map((entry) => (
                <li key={`${entry.title}-${entry.period ?? ''}`}>
                  <strong>{entry.title}</strong>
                  {entry.organisation && <span>{entry.organisation}</span>}
                  {entry.period && <span>{entry.period}</span>}
                  <p>{entry.description}</p>
                </li>
              ))}
            </ol>
          ) : (
            <PendingState label="A confirmar">
              {pendingContent.education}
            </PendingState>
          )}
        </div>
      </div>
    </section>
  )
}
