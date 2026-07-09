import styles from './Pagination.module.css'
import { PaginationControls } from '@/common/components/Pagination/PaginationControls/PaginationControls'
import { PageSizeSelector } from '@/common/components/Pagination/PageSizeSelector/PageSizeSelector'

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
  return (
    <div className={styles.container}>
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        siblingsCount={siblingsCount}
        expandStep={expandStep}
      />

      <PageSizeSelector pageSize={pageSize} changePageSize={changePageSize} />
    </div>
  )
}
