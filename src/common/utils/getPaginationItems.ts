export type PaginationOptions = {
  currentPage: number
  totalPages: number
  leftExtra: number
  rightExtra: number
  siblingsCount?: number
  minTotalPages?: number
}

export type PaginationItem = number | 'left-dots' | 'right-dots'

export const getPaginationItems = ({
  currentPage,
  totalPages,
  leftExtra,
  rightExtra,
  siblingsCount = 2,
  minTotalPages = 7,
}: PaginationOptions): PaginationItem[] => {
  const result: PaginationItem[] = []

  // 1. БАЗОВЫЙ СЛУЧАЙ: Если страниц мало (7 или меньше), они все поместятся, троеточия не нужны
  if (totalPages <= minTotalPages) {
    for (let i = 1; i <= totalPages; i++) result.push(i)
    return result
  }

  // 2. ВЫЧИСЛЕНИЕ ГРАНИЦ ЦЕНТРАЛЬНОГО БЛОКА
  // leftBound: первая страница центрального блока.
  // Math.max(2, ...) гарантирует, что мы не начнем раньше 2-й страницы,
  // так как 1-я страница всегда отображается отдельно и мы не хотим дублирования.
  const leftBound = Math.max(2, currentPage - siblingsCount)

  // rightBound: последняя страница центрального блока.
  // Math.min(..., totalPages - 1) гарантирует, что мы не зайдем на последнюю страницу,
  // так как она тоже всегда отображается отдельно.
  const rightBound = Math.min(totalPages - 1, currentPage + siblingsCount)

  // ==========================================
  // 3. ЛЕВАЯ ЧАСТЬ (от 1-й страницы до центрального блока)
  // ==========================================

  // ПЕРВАЯ СТРАНИЦА: Добавляем её ВСЕГДА, независимо от состояния троеточий.
  result.push(1)

  if (leftExtra > 0) {
    // СЛУЧАЙ А: Левое троеточие РАСКРЫТО.
    // Мы показываем дополнительные страницы, начиная со 2-й.
    const showFrom = 2
    // showTo не может превышать leftBound - 1, чтобы не пересекаться с центральным блоком.
    const showTo = Math.min(leftExtra + 1, leftBound - 1)

    for (let i = showFrom; i <= showTo; i++) {
      result.push(i)
    }

    // Если после раскрытых страниц всё ещё есть разрыв до центрального блока,
    // оставляем левое троеточие, чтобы показать, что можно раскрыть ещё.
    if (showTo < leftBound - 1) {
      result.push('left-dots')
    }
  } else {
    // СЛУЧАЙ Б: Левое троеточие СВЁРНУТО (leftExtra === 0).
    // Если между 1-й страницей и центральным блоком есть разрыв (leftBound > 2),
    // мы ставим троеточие.
    if (leftBound > 2) {
      result.push('left-dots')
    }
  }

  // ==========================================
  // 4. ЦЕНТРАЛЬНАЯ ЧАСТЬ (текущая страница и соседи)
  // ==========================================
  for (let i = leftBound; i <= rightBound; i++) {
    result.push(i)
  }

  // ==========================================
  // 5. ПРАВАЯ ЧАСТЬ (от центрального блока до последней страницы)
  // ==========================================
  if (rightExtra > 0) {
    // СЛУЧАЙ А: Правое троеточие РАСКРЫТО.
    const showFrom = rightBound + 1
    // showTo не может превышать totalPages - 1, чтобы не пересекаться с последней страницей.
    const showTo = Math.min(totalPages - 1, rightBound + rightExtra)

    for (let i = showFrom; i <= showTo; i++) {
      result.push(i)
    }

    // Если до последней страницы всё ещё есть разрыв, оставляем правое троеточие.
    if (showTo < totalPages - 1) {
      result.push('right-dots')
    }
  } else {
    // СЛУЧАЙ Б: Правое троеточие СВЁРНУТО (rightExtra === 0).
    // Если между центральным блоком и последней страницей есть разрыв, ставим троеточие.
    if (rightBound < totalPages - 1) {
      result.push('right-dots')
    }
  }

  // ПОСЛЕДНЯЯ СТРАНИЦА: Добавляем её ВСЕГДА (если страниц больше 1, чтобы не дублировать единицу).
  if (totalPages > 1) {
    result.push(totalPages)
  }

  return result
}
