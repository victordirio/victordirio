import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={`${styles.inner} page-wrap`}>
        <div className={styles.identity}>
          <h1 id="hero-title">
            Victor
            <br />
            Pedro<span aria-hidden="true">.</span>
          </h1>
          <p className={styles.role}>{profile.role}</p>
        </div>

        <div className={styles.introduction}>
          <p>{profile.introduction}</p>

          {profile.interests.length > 0 && (
            <div className={styles.interests}>
              <h2>Áreas de interesse</h2>
              <ul>
                {profile.interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.actions}>
            <a className="button button-primary" href="#projectos">
              Explorar projectos
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <a
              className="text-link"
              href="https://github.com/victordirio"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <div className={styles.bottomLine} aria-hidden="true">
          <span>Desenvolvimento web</span>
          <span>Interfaces</span>
          <span>Soluções digitais</span>
        </div>
      </div>
    </section>
  )
}
