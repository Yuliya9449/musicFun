import { getPaginationItems, type PaginationItem } from '@/common/utils/getPaginationItems'
import { useMemo, useState } from 'react'

type PaginationOptions = {
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
  siblingsCount?: number
  expandStep?: number // На сколько страниц "раскрывать" список при клике на троеточие
}

export const usePagination = ({
  currentPage,
  totalPages,
  siblingsCount = 2,
  onPageChange,
  expandStep = 10,
}: PaginationOptions) => {
  // отслеживанием насколько "раскрыты" скрытые страницы слева и справа от центрального блока.
  const [leftExtra, setLeftExtra] = useState(0)
  const [rightExtra, setRightExtra] = useState(0)

  const pages = useMemo(() => {
    return getPaginationItems({ currentPage, totalPages, leftExtra, rightExtra, siblingsCount })
  }, [totalPages, currentPage, siblingsCount, leftExtra, rightExtra])

  // При переходе на другую мы сбрасываем раскрытие троеточий, чтобы интерфейс оставался компактным.
  const handlePageChange = (page: number) => {
    setLeftExtra(0)
    setRightExtra(0)
    onPageChange(page)
  }

  const handleButtonClick = (page: PaginationItem) => {
    if (page === 'left-dots') {
      // Вычисляем максимальное количество страниц, которые МОЖНО раскрыть слева.
      // Формула: (текущая страница - соседи) - (1-я страница) - (1 страница запаса перед центром)
      const maxLeft = currentPage - siblingsCount - 2

      // Увеличиваем leftExtra на expandStep, но не больше, чем доступно страниц (maxLeft)
      if (leftExtra < maxLeft) {
        setLeftExtra((prev) => Math.min(prev + expandStep, maxLeft))
      }
      return
    }

    if (page === 'right-dots') {
      // Вычисляем максимальное количество страниц, которые МОЖНО раскрыть справа.
      const maxRight = totalPages - currentPage - siblingsCount - 1

      // Увеличиваем rightExtra на expandStep, но не больше, чем доступно страниц (maxRight)
      if (rightExtra < maxRight) {
        setRightExtra((prev) => Math.min(prev + expandStep, maxRight))
      }
      return
    }

    if (typeof page === 'number') {
      handlePageChange(page)
    }
  }

  // Флаги, определяющие, есть ли ещё скрытые страницы, которые можно раскрыть.
  // Нужны для того, чтобы сделать троеточие неактивным (disabled), когда раскрывать больше нечего.
  const canExpandLeft = leftExtra < currentPage - siblingsCount - 2
  const canExpandRight = rightExtra < totalPages - currentPage - siblingsCount - 1

  return {
    pages,
    handleButtonClick,
    handlePageChange,
    canExpandLeft,
    canExpandRight,
  }
}
