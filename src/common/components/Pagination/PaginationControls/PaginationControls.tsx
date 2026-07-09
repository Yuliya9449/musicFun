import styles from './PaginationControls.module.css'
import { usePagination } from '@/common/hooks'
import { PageButton } from './PageButton/PageButton'

type Props = {
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
  siblingsCount?: number
  expandStep?: number // На сколько страниц "раскрывать" список при клике на троеточие
}

export const PaginationControls = ({ currentPage, totalPages, onPageChange, siblingsCount, expandStep }: Props) => {
  const { pages, handlePageChange, handleButtonClick, canExpandLeft, canExpandRight } = usePagination({
    currentPage,
    totalPages,
    onPageChange,
    siblingsCount,
    expandStep,
  })

  return (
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
  )
}
