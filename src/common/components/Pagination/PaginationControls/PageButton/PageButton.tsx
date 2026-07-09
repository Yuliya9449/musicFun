import type { PaginationItem } from '@/common/utils/getPaginationItems'
import styles from './PageButton.module.css'
import st from '../PaginationControls.module.css'

type Props = {
  page: PaginationItem
  currentPage: number
  canExpandLeft: boolean
  canExpandRight: boolean
  onClick: (page: PaginationItem) => void
}

export const PageButton = ({ page, currentPage, canExpandLeft, canExpandRight, onClick }: Props) => {
  const isActive = page === currentPage
  const isLeftDots = page === 'left-dots'
  const isRightDots = page === 'right-dots'
  const isDots = isLeftDots || isRightDots

  const canClickDots = (isLeftDots && canExpandLeft) || (isRightDots && canExpandRight)

  const buttonClassName = `${st.button} ${isActive ? styles.buttonActive : ''} ${isDots ? styles.buttonDots : ''}`

  return (
    <button
      type="button"
      onClick={() => onClick(page)}
      className={buttonClassName}
      disabled={isDots && !canClickDots}
      aria-current={isActive ? 'page' : undefined} // ✅ A11y: сообщаем скринридерам, какая страница текущая
      aria-label={
        isLeftDots
          ? 'Показать предыдущие страницы'
          : isRightDots
            ? 'Показать следующие страницы'
            : `Перейти на страницу ${page}`
      }
    >
      {isDots ? '...' : page}
    </button>
  )
}
