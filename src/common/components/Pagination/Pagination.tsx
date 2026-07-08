import styles from './Pagination.module.css'
import { PageButton } from '@/common/components/Pagination/PageButton/PageButton'
import { usePagination } from '@/common/hooks'
import { PageSizeOptions } from '@/common/constants'

type Props = {
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
  siblingsCount?: number
  expandStep?: number // На сколько страниц "раскрывать" список при клике на троеточие
  pageSize: number
  changePageSize: (size: number) => void
}

export const Pagination = ({
  totalPages,
  currentPage,
  onPageChange,
  siblingsCount,
  expandStep,
  changePageSize,
  pageSize,
}: Props) => {
  const { pages, handlePageChange, handleButtonClick, canExpandLeft, canExpandRight } = usePagination({
    currentPage,
    totalPages,
    onPageChange,
    siblingsCount,
    expandStep,
  })

  return (
    <div className={styles.container}>
      <nav className={styles.pagination} aria-label="Pagination">
        {/* Кнопка "Назад" (Предыдущая страница) */}

        <button
          type="button"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1} // Неактивна на первой странице
          className={`${styles.button} ${styles.buttonNav}`}
          aria-label="Предыдущая страница"
        >
          {'«'}
        </button>

        {/* страницы и троеточия */}
        {pages.map((page) => (
          <PageButton
            key={page}
            page={page}
            currentPage={currentPage}
            canExpandLeft={canExpandLeft}
            canExpandRight={canExpandRight}
            onClick={handleButtonClick}
          />
        ))}

        {/* Кнопка "Вперед" (Следующая страница) */}
        <button
          type="button"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages} // Неактивна на последней странице
          className={`${styles.button} ${styles.buttonNav}`}
          aria-label="Следующая страница"
        >
          {'»'}
        </button>
      </nav>
      <label className={styles.pageSizeLabel}>
        Show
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
        per page
      </label>
    </div>
  )
}
