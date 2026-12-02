import { PendingState } from '../components/PendingState'
import { SectionHeading } from '../components/SectionHeading'
import { pendingContent, projects } from '../data/portfolio'
import styles from './ProjectsSection.module.css'

const projectStatusLabels = {
  concluido: 'Concluído',
  'em-desenvolvimento': 'Em desenvolvimento',
  prototipo: 'Protótipo',
  'por-confirmar': 'Estado por confirmar',
}

export function ProjectsSection() {
  return (
    <section
      className="content-section page-wrap"
      id="projectos"
      aria-labelledby="projects-title"
    >
      <SectionHeading
        id="projects-title"
        title="Projectos"
        description="Projectos com fontes públicas; os contributos são descritos apenas até onde a evidência permite."
      />

      {projects.length > 0 ? (
        <ul className={styles.projectList}>
          {projects.map((project) => (
            <li className={styles.project} key={project.name}>
              {project.image && (
                <img
                  className={styles.image}
                  src={project.image.src}
                  alt={project.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div>
                <h3>{project.name}</h3>
                <span className={styles.status}>
                  {projectStatusLabels[project.status]}
                </span>
                <p>{project.summary}</p>
              </div>
              <div className={styles.details}>
                <dl>
                  <div>
                    <dt>Problema</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt>Contributo</dt>
                    <dd>{project.contribution}</dd>
                  </div>
                </dl>
                {project.features.length > 0 && (
                  <div className={styles.features}>
                    <h4>Funcionalidades</h4>
                    <ul>
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className={styles.technologies}>
                  <h4>Tecnologias</h4>
                  <ul aria-label={`Tecnologias de ${project.name}`}>
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.links}>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      Ver demonstração
                    </a>
                  )}
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ver repositório
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <PendingState label="Projectos por confirmar">
            {pendingContent.projects}
          </PendingState>
        </div>
      )}
    </section>
  )
}
