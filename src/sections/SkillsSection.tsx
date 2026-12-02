import { PendingState } from '../components/PendingState'
import { SectionHeading } from '../components/SectionHeading'
import { pendingContent, skillGroups } from '../data/portfolio'
import styles from './SkillsSection.module.css'

const experienceLabels = {
  pratica: 'Experiência prática',
  familiaridade: 'Familiaridade',
  aprendizagem: 'Em aprendizagem',
}

export function SkillsSection() {
  return (
    <section
      className="content-section page-wrap"
      id="competencias"
      aria-labelledby="skills-title"
    >
      <SectionHeading
        id="skills-title"
        title="Competências"
        description="Tecnologias, ferramentas e idiomas agrupados a partir do currículo."
      />
      <ul className={styles.groups}>
        {skillGroups.map((group) => (
          <li key={group.name}>
            <span>{group.name}</span>
            {group.skills.length > 0 ? (
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <span>{skill.name}</span>
                    <span className={styles.status}>
                      {experienceLabels[skill.experience]}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <span className={styles.status}>Por confirmar</span>
            )}
          </li>
        ))}
      </ul>
      {skillGroups.every((group) => group.skills.length === 0) && (
        <PendingState>{pendingContent.skills}</PendingState>
      )}
    </section>
  )
}
