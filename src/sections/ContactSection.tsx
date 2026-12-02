import { ArrowUpRight, Github, Mail, Phone } from 'lucide-react'
import { PendingState } from '../components/PendingState'
import { SectionHeading } from '../components/SectionHeading'
import { contactLinks, pendingContent } from '../data/portfolio'
import styles from './ContactSection.module.css'

export function ContactSection() {
  return (
    <section
      className={`content-section page-wrap ${styles.contact}`}
      id="contacto"
      aria-labelledby="contact-title"
    >
      <SectionHeading
        id="contact-title"
        title="Contacto"
        description="Entra em contacto por email ou telefone, ou acompanha o trabalho público no GitHub."
      />
      <div className={styles.links}>
        {contactLinks.map((link) => (
          <a
            className={styles.github}
            href={link.href}
            key={link.label}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
          >
            {link.label === 'GitHub' ? (
              <Github aria-hidden="true" size={20} />
            ) : link.label === 'Email' ? (
              <Mail aria-hidden="true" size={20} />
            ) : (
              <Phone aria-hidden="true" size={20} />
            )}
            <span>{link.label}</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        ))}
      </div>
      <div className={styles.pending}>
        <PendingState label="LinkedIn">{pendingContent.linkedin}</PendingState>
      </div>
    </section>
  )
}
