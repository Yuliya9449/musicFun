import styles from './LinearProgress.module.css'

type Props = {
  isShowProgress: boolean
  height?: number
}

export const LinearProgress = ({ isShowProgress, height = 3 }: Props) => {
  return (
    // обёртка чтоб не дёргалось
    <div className={styles.progressContainer} style={{ height }}>
      {isShowProgress && (
        <div className={styles.root}>
          <div className={`${styles.bar} ${styles.indeterminate1}`} />
          <div className={`${styles.bar} ${styles.indeterminate2}`} />
        </div>
      )}
    </div>
  )
}
