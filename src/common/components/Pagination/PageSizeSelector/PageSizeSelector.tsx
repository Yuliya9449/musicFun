import styles from './PageSizeSelector.module.css'
import { PageSizeOptions } from '@/common/constants'

type Props = {
  pageSize: number
  changePageSize: (size: number) => void
}

export const PageSizeSelector = ({ pageSize, changePageSize }: Props) => {
  return (
    <label className={styles.pageSizeLabel}>
      <span className={styles.pageSizeText}>Show</span>
      <select
        className={styles.pageSizeSelect}
        value={pageSize}
        onChange={(e) => changePageSize(Number(e.target.value))}
        aria-label="Items per page"
      >
        {PageSizeOptions.map((size) => (
          <option value={size} key={size}>
            {size}
          </option>
        ))}
      </select>
      <span className={styles.pageSizeText}>per page</span>
    </label>
  )
}
