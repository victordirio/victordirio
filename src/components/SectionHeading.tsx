import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  id: string
  title: string
  description?: string
}

export function SectionHeading({
  id,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
