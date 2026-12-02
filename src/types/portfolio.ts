export type ProjectStatus =
  'concluido' | 'em-desenvolvimento' | 'prototipo' | 'por-confirmar'

export interface Project {
  name: string
  summary: string
  problem: string
  features: string[]
  technologies: string[]
  contribution: string
  status: ProjectStatus
  demoUrl?: string
  repositoryUrl?: string
  image?: {
    src: string
    alt: string
  }
}

export interface Skill {
  name: string
  experience: 'pratica' | 'familiaridade' | 'aprendizagem'
}

export interface SkillGroup {
  name: string
  skills: Skill[]
}

export interface JourneyEntry {
  title: string
  organisation?: string
  period?: string
  description: string
}

export interface ContactLink {
  label: string
  href: string
  external?: boolean
}
