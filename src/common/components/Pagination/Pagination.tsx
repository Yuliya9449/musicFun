import styles from './Pagination.module.css'
import { PageButton } from '@/common/components/Pagination/PageButton/PageButton'
import { usePagination } from '@/common/hooks'

type Props = {
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
  siblingsCount?: number
  expandStep?: number // На сколько страниц "раскрывать" список при клике на троеточие
}

export const Pagination = ({ totalPages, currentPage, onPageChange, siblingsCount, expandStep }: Props) => {
  const { pages, handlePageChange, handleButtonClick, canExpandLeft, canExpandRight } = usePagination({
    currentPage,
    totalPages,
    onPageChange,
    siblingsCount,
    expandStep,
  })

  return (
    <nav className={styles.container} aria-label="Pagination">
      {/* Кнопка "Назад" (Предыдущая страница) */}
      {totalPages > 1 && currentPage !== 1 && (
        <button
          type="button"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1} // Неактивна на первой странице
          className={`${styles.button} ${styles.buttonNav}`}
          aria-label="Предыдущая страница"
        >
          {'«'}
        </button>
      )}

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
      {totalPages > 1 && currentPage !== totalPages && (
        <button
          type="button"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages} // Неактивна на последней странице
          className={`${styles.button} ${styles.buttonNav}`}
          aria-label="Следующая страница"
        >
          {'»'}
        </button>
      )}
    </nav>
  )
}
