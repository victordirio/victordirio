import styles from './PendingState.module.css'

interface PendingStateProps {
  children: string
  label?: string
}

export function PendingState({
  children,
  label = 'Informação por confirmar',
}: PendingStateProps) {
  return (
    <div className={styles.pending}>
      <span className={styles.label}>{label}</span>
      <p>{children}</p>
    </div>
  )
}
